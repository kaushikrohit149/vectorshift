import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace('customOutput-', 'output_')
  );

  const [outputType, setOutputType] = useState(
    data?.outputType || 'Text'
  );

  return (
    <BaseNode
      title="📤 Output"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-value`,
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
            placeholder="Enter output name"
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
            value={outputType}
            onChange={(e) => setOutputType(e.target.value)}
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
            <option value="File">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};