import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge, useEdges } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useEffect, useState, useCallback } from 'react';
import EditorModal from './EditorModal';

function Editor({ gameData }){
    const [isLoading, setIsLoading] = useState(true);
    const [nodes, setNodes] = useState(null);
    const [edges, setEdges] = useState(null);
    const [editTarget, setEditTarget] = useState(null);
    useEffect(() => {
        const nodesTemp = [];
        const edgesTemp = [];
        function extractNodes(){
            gameData.sections.forEach(section => {
                console.log(section)
                nodesTemp.push({id: section.id, position: {...section.editorPosition}, data: { label:section.title }})
                if (section.choices) section.choices.forEach(choice => {
                    const nextId = choice.nextSectionId;
                    let idOffset = 1;
                    if (edgesTemp.find(edge => edge.id === `${section.id}-${nextId}`)){
                        while (edgesTemp.find(edge => edge.id === `${section.id}-${nextId}-${idOffset}`)) idOffset++;
                        edgesTemp.push({id: `${section.id}-${nextId}-${idOffset}`, source: section.id, target: nextId})
                    }
                    else edgesTemp.push({id: `${section.id}-${nextId}`, source: section.id, target: nextId})
                })
            })
            setNodes(nodesTemp);
            setEdges(edgesTemp);
        }
        extractNodes();
    }, [])
    const onNodesChange = useCallback(changes => setNodes(prev => applyNodeChanges(changes, prev)), []);
    const onEdgesChange = useCallback(changes => setEdges(prev => applyEdgeChanges(changes, prev)), []);
    const onConnect = useCallback(params => setEdges(prev => addEdge(params, prev)), []);
    const handleClick = useCallback((event, target) => setEditTarget(target));

    if (nodes) return (<>
        <div style={{ width: '100vw', height: '100vh' }}>
            <ReactFlow nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
            onNodeClick={handleClick}
            onEdgeClick={handleClick}
            />
        </div>
        {editTarget && <EditorModal target={editTarget}/>}
    </>)
}
export default Editor