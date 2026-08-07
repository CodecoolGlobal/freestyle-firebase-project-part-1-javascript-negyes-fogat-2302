import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge, useEdges } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useEffect, useState, useCallback, useContext } from 'react';
import EditorPanel from './EditorPanel';
import { GameContext } from '../Context/GameContext';
import OffsetEdge from './OffsetEdge';

function Editor(){
    const {gameData} = useContext(GameContext)
    const [isLoading, setIsLoading] = useState(true);
    const [nodes, setNodes] = useState(null);
    const [edges, setEdges] = useState(null);
    const [editTarget, setEditTarget] = useState(null);
    const edgeTypes = {
    offset: OffsetEdge,
    };
    useEffect(() => {
        const nodesTemp = [];
        const edgesTemp = [];
        function extractNodes(){
            gameData.sections.forEach(section => {
                nodesTemp.push({id: section.id, position: {...section.editorPosition}, data: { label:section.title }})
                if (section.choices) section.choices.forEach(choice => {
                    let pathOffset = 80 * edgesTemp.filter(edge => choice.nextSectionId === edge.target && edge.source === section.id).length
                    console.log(pathOffset)
                    edgesTemp.push({id: choice.id, source: section.id, target: choice.nextSectionId, type:"offset", data:{offset:pathOffset}})
                })
            })
            setNodes(nodesTemp);
            setEdges(edgesTemp);
        }
        extractNodes();
    }, [gameData])
    const onNodesChange = useCallback(changes => setNodes(prev => applyNodeChanges(changes, prev)), []);
    const onEdgesChange = useCallback(changes => setEdges(prev => applyEdgeChanges(changes, prev)), []);
    const onConnect = useCallback(params => setEdges(prev => addEdge(params, prev)), []);
    function handleClick(target, type, onChange){
        setEditTarget({type:type, data:target})
    }

    if (nodes) return (<>
        <div style={{ width: '100vw', height: '60vh' }}>
            <ReactFlow nodes={nodes}
            edges={edges}
            edgeTypes={edgeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
            onNodeClick={(event, node) => handleClick(node, "node")}
            onEdgeClick={(event, edge) => {
                const choice = gameData.sections.find(
                    section => section.id === edge.source
                ).choices.find(
                    choice => choice.id === edge.id
                );

                handleClick(choice, "edge")}}
            />
        </div>
        {editTarget && <EditorPanel target={editTarget} onClose={() => setEditTarget(null)}/>}
    </>)
}
export default Editor