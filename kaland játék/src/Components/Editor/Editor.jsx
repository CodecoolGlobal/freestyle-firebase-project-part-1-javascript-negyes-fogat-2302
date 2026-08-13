import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useEffect, useState, useCallback, useContext } from 'react';
import EditorPanel from './Shared/EditorPanel';
import './styles/editor-flow.css';
import './styles/editor-toolbar.css';
import { GameContext } from '../../Context/GameContext';
import OffsetEdge from './Flow Components/OffsetEdge';
import { useAuth } from '../../Context/AuthProvider';
import { useNavigate } from 'react-router-dom';

function Editor() {
  const { gameData, setGameData, GAME_ID, MAIN_URL } = useContext(GameContext);
  const navigate = useNavigate();
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [editTarget, setEditTarget] = useState(null);
  const edgeTypes = {
    offset: OffsetEdge,
  };

  const {user} = useAuth()

  const getUniqueChoiceId = (sourceId, targetId, existingEdges = edges) => {
    const existingIds = existingEdges ? existingEdges.map(edge => edge.id) : []
    let base = `${sourceId}-${targetId}`;
    let candidate = base;
    let index = 1;
    while (existingIds.includes(candidate)) {
      candidate = `${base}-${index}`;
      index += 1;
    }
    return candidate;
  };

  const updateGameDataSections = (updatedSections) => {
    setGameData((prevGameData) => {
      if (prevGameData.sections === updatedSections) return prevGameData;
      return { ...prevGameData, sections: updatedSections };
    });
  };

  const handleSaveNode = (originalId, updatedNode) => {
    const updatedSections = gameData.sections
      .map((section) => {
        if (section.id === originalId) {
          return {
            ...section,
            ...updatedNode,
          };
        }
        return section;
      })
      .map((section) => ({
        ...section,
        choices: section.choices?.map((choice) => ({
          ...choice,
          nextSectionId: choice.nextSectionId === originalId ? updatedNode.id : choice.nextSectionId,
        })) ?? [],
      }));

    updateGameDataSections(updatedSections);
    setEditTarget(null);
  };

  const handleDeleteNode = (nodeId) => {
    const filteredSections = gameData.sections
      .filter((section) => section.id !== nodeId)
      .map((section) => ({
        ...section,
        choices: section.choices?.filter((choice) => choice.nextSectionId !== nodeId) ?? [],
      }));

    updateGameDataSections(filteredSections);
    setEditTarget(null);
  };

  const handleUpdateChoice = (sourceId, updatedChoice) => {
    const updatedSections = gameData.sections.map((section) => {
      if (section.id !== sourceId) return section;
      return {
        ...section,
        choices: section.choices?.map((choice) => (choice.id === updatedChoice.id ? updatedChoice : choice)) ?? [],
      };
    });

    updateGameDataSections(updatedSections);

    setEditTarget((prev) => {
      if (prev?.type !== 'edge' || prev?.data?.id !== updatedChoice.id) {
        return prev;
      }
      return {
        ...prev,
        data: updatedChoice,
      };
    });
  };

  const handleRemoveChoice = (sourceId, choiceId) => {
    const updatedSections = gameData.sections.map((section) => {
      if (section.id !== sourceId) return section;
      return {
        ...section,
        choices: section.choices?.filter((choice) => choice.id !== choiceId) ?? [],
      };
    });

    updateGameDataSections(updatedSections);
    setEditTarget(null);
  };

  const handleAddNode = () => {
    const newId = `new-section-${Date.now()}`;
    const newSection = {
      id: newId,
      chapter: 1,
      title: 'New node',
      text: '',
      imageUrl: '',
      enemyId: null,
      eventId: null,
      puzzleId: null,
      choices: [],
      editorPosition: { x: 100, y: 100 },
    };

    updateGameDataSections([...gameData.sections, newSection]);
    setEditTarget({
      type: 'node',
      data: { id: newId },
      onChange: handleSaveNode,
      onDelete: handleDeleteNode,
    });
  };

  const nodesEqual = (a, b) => {
    if (a.length !== b.length) return false;
    return a.every((node, index) => {
      const other = b[index];
      return (
        node.id === other.id &&
        node.position.x === other.position.x &&
        node.position.y === other.position.y &&
        node.data?.label === other.data?.label
      );
    });
  };

  const edgesEqual = (a, b) => {
    if (a.length !== b.length) return false;
    return a.every((edge, index) => {
      const other = b[index];
      return (
        edge.id === other.id &&
        edge.source === other.source &&
        edge.target === other.target &&
        edge.type === other.type &&
        edge.data?.offset === other.data?.offset
      );
    });
  };

  useEffect(() => {
    if (!gameData) return;

    const nextNodes = gameData.sections.map((section) => ({
      id: section.id,
      position: { ...section.editorPosition },
      data: { label: section.title },
    }));

    const nextEdges = [];
    gameData.sections.forEach((section) => {
      section.choices?.forEach((choice) => {
        const pathOffset = 80 * nextEdges.filter((edge) => edge.source === section.id && edge.target === choice.nextSectionId).length;
        nextEdges.push({
          id: getUniqueChoiceId(section.id, choice.nextSectionId, nextEdges),
          source: section.id,
          target: choice.nextSectionId,
          type: 'offset',
          data: { offset: pathOffset },
        });
      });
    });
    
    setEdges((prevEdges) => (edgesEqual(prevEdges, nextEdges) ? prevEdges : nextEdges));
    setNodes((prevNodes) => (nodesEqual(prevNodes, nextNodes) ? prevNodes : nextNodes));
  }, [gameData]);

  const onNodesChange = useCallback(
    (changes) => {
      setNodes((prevNodes) => {
        const nextNodes = applyNodeChanges(changes, prevNodes);
        if (!gameData) return nextNodes;

        const updatedSections = gameData.sections.map((section) => {
          const node = nextNodes.find((item) => item.id === section.id);
          if (!node) return section;
          if (
            section.editorPosition?.x === node.position.x &&
            section.editorPosition?.y === node.position.y
          ) {
            return section;
          }
          return {
            ...section,
            editorPosition: { ...node.position },
          };
        });

        const hasPositionChange = updatedSections.some((section, index) => section !== gameData.sections[index]);
        if (hasPositionChange) {
          updateGameDataSections(updatedSections);
        }

        return nextNodes;
      });
    },
    [gameData]
  );

  const onEdgesChange = useCallback(
    (changes) => {
      if (!gameData) {
        setEdges((prev) => applyEdgeChanges(changes, prev));
        return;
      }

      const removedEdgeIds = changes.filter((change) => change.type === 'remove').map((change) => change.id);
      if (removedEdgeIds.length) {
        const updatedSections = gameData.sections.map((section) => ({
          ...section,
          choices: section.choices?.filter((choice) => !removedEdgeIds.includes(choice.id)) ?? [],
        }));
        updateGameDataSections(updatedSections);
      }

      setEdges((prev) => applyEdgeChanges(changes, prev));
    },
    [gameData]
  );

  const onConnect = useCallback(
    (params) => {
      if (!gameData) return;
      const newChoice = {
        id: getUniqueChoiceId(params.source, params.target),
        text: 'New choice',
        nextSectionId: params.target,
        requirements: [],
        effects: [],
      };

      const updatedSections = gameData.sections.map((section) => {
        if (section.id !== params.source) return section;
        return {
          ...section,
          choices: [...(section.choices ?? []), newChoice],
        };
      });

      updateGameDataSections(updatedSections);
      setEdges((prev) => {
        const pathOffset = 80 * prev.filter((edge) => edge.source === params.source && edge.target === params.target).length;
        return addEdge({ ...params, id: newChoice.id, type: 'offset', data: { offset: pathOffset } }, prev);
      });
    },
    [gameData]
  );

  const handleNodeClick = (event, node) => {
    setEditTarget({
      type: 'node',
      data: node,
      onChange: handleSaveNode,
      onDelete: handleDeleteNode,
    });
  };

  const handleEdgeClick = (event, edge) => {
    const section = gameData.sections.find((section) => section.id === edge.source);
    const choice = section?.choices?.find((choice) => choice.id === edge.id);
    if (!choice) return;

    setEditTarget({
      type: 'edge',
      data: choice,
      onChange: (updatedChoice) => handleUpdateChoice(edge.source, updatedChoice),
      onDelete: () => handleRemoveChoice(edge.source, edge.id),
    });
  };

  async function handleSaveClick() {
    const response = await fetch(`${MAIN_URL}data/${GAME_ID}.json?auth=${await user.getIdToken()}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sections: gameData.sections,
      }),
    });

    if (!response.ok) {
      throw new Error(`Save failed: ${response.status}`);
    }
  }

  if (!gameData) return null;

  return (
    <>
      <div className="editor-toolbar">
        <div className="toolbar-left">
          <button type="button" onClick={() => navigate('/') }>
            Vissza a főmenübe
          </button>
          <button type="button" onClick={handleAddNode}>
            + Add Node
          </button>
        </div>
        <button type="button" onClick={handleSaveClick}>Save Changes</button>
      </div>

      <div className="editor-wrapper">
        <div className="editor-canvas">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            edgeTypes={edgeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
            onNodeClick={handleNodeClick}
            onEdgeClick={handleEdgeClick}
          />
        </div>

        {editTarget && <EditorPanel target={editTarget} onClose={() => setEditTarget(null)} />}
      </div>
    </>
  );
}

export default Editor;
