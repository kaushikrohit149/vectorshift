import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
    return (
        <div
            style={{
                width: '180px',
                background: '#fff',
                borderRight: '1px solid #e5e7eb',
                padding: '20px',
            }}
        >
            <h3
                style={{
                    marginTop: 0,
                    marginBottom: '20px',
                    fontSize: '18px',
                    color: '#111827',
                }}
            >
                Nodes
            </h3>

            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                }}
            >
                <DraggableNode type="customInput" label="📥 Input" />
                <DraggableNode type="llm" label="🤖 LLM" />
                <DraggableNode type="text" label="📝 Text" />
                <DraggableNode type="api" label="🔗 API" />
                <DraggableNode type="email" label="📧 Email" />
                <DraggableNode type="customOutput" label="📤 Output" />
            </div>
        </div>
    );
};