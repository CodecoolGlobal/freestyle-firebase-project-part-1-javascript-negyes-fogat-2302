import EdgeEditor from "../EdgeEditor/EdgeEditor"
import NodeEditor from "../NodeEditor/NodeEditor"
import '../styles/editor-panel.css'

function EditorPanel({ target, onClose }) {
    function chooseEditorType() {
        switch (target.type) {
            case 'node':
                return <NodeEditor data={target.data} onChange={target.onChange} onDelete={target.onDelete} />;
            case 'edge':
                return <EdgeEditor choice={target.data} onChange={target.onChange} onDelete={target.onDelete} />;
            default:
                return null;
        }
    }

    return (
        <div className="editor-panel">
            <div className="header">
                <button onClick={onClose}>X</button>
            </div>
            {chooseEditorType()}
        </div>
    );
}

export default EditorPanel;