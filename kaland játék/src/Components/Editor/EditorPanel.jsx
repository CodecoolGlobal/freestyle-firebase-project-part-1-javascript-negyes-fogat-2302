import EdgeEditor from "./EdgeEditor/EdgeEditor"
import NodeEditor from "./NodeEditor/NodeEditor"

function EditorPanel({ target, onClose }){

    function chooseEditorType(){
        switch(target.type){
            case "node":
                return <NodeEditor data={target.data}/>
            case "edge":
                return <EdgeEditor choice={target.data} onChange={target.onChange}/>
        }
    }

    return <div className="editor-panel">
        <div className="header">
            <button onClick={onClose}>X</button>
        </div>
        {chooseEditorType()}
    </div>
}

export default EditorPanel