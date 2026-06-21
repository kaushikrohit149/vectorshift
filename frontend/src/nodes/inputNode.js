import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace('customInput-', 'input_')
  );

  const [inputType, setInputType] = useState(
    data?.inputType || 'Text'
  );

  return (
    <BaseNode
      title="📥 Input"
      handles={[
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-value`,
        },
      ]}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <label
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            fontSize: '13px',
            fontWeight: '500',
          }}
        >
          Name
          <input
            value={currName}
            onChange={(e) => setCurrName(e.target.value)}
            placeholder="Enter input name"
            style={{
              padding: '8px 10px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              outline: 'none',
              fontSize: '13px',
            }}
          />
        </label>

        <label
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            fontSize: '13px',
            fontWeight: '500',
          }}
        >
          Type
          <select
            value={inputType}
            onChange={(e) => setInputType(e.target.value)}
            style={{
              padding: '8px 10px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              background: 'white',
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};