import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      title="🤖 LLM"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-system`,
          style: {
            top: '35%',
            background: '#f59e0b',
          },
        },
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-prompt`,
          style: {
            top: '70%',
            background: '#f59e0b',
          },
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-response`,
          style: {
            background: '#10b981',
          },
        },
      ]}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div
          style={{
            padding: '10px',
            borderRadius: '8px',
            background: '#fff7ed',
            border: '1px solid #fed7aa',
            fontSize: '13px',
            color: '#9a3412',
            textAlign: 'center',
            fontWeight: '500',
          }}
        >
          AI Model Processing
        </div>

        <div
          style={{
            fontSize: '12px',
            color: '#64748b',
            textAlign: 'center',
          }}
        >
          System Prompt + User Prompt
          <br />
          ↓
          <br />
          AI Response
        </div>
      </div>
    </BaseNode>
  );
};