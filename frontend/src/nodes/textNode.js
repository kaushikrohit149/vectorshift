import { useState, useRef, useEffect } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(
    data?.text || '{{input}}'
  );

  const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;

  const variables = [
    ...new Set(
      [...currText.matchAll(regex)]
        .map(match => match[1])
    )
  ];

  const textareaRef = useRef(null);

  const lines = currText.split('\n').length;

  const HANDLE_START = 60;
  const HANDLE_SPACING = 32;

  const variableHeight =
    variables.length * HANDLE_SPACING;

  const nodeHeight = Math.max(
    180,
    lines * 28 + 110,
    variableHeight + 100
  );

  useEffect(() => {
    const textarea = textareaRef.current;

    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height =
        textarea.scrollHeight + 'px';
    }
  }, [currText]);

  const variableLabels = variables.map(
    (variable, index) => (
      <div
        key={variable}
        style={{
          position: 'absolute',
          left: '-85px',
          width: '75px',
          textAlign: 'right',
          top: `${HANDLE_START + index * HANDLE_SPACING}px`,
          fontSize: '12px',
          color: '#7c3aed',
          fontWeight: '600',
        }}
      >
        {variable}
      </div>
    )
  );

  return (
    <BaseNode
      minHeight={nodeHeight}
      title="📝 Text"
      handles={[
        ...variables.map((variable, index) => ({
          type: 'target',
          position: Position.Left,
          id: `${id}-${variable}`,
          style: {
            top: `${HANDLE_START + index * HANDLE_SPACING}px`,
            background: '#8b5cf6',
          },
        })),
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-output`,
          style: {
            background: '#8b5cf6',
          },
        },
      ]}
    >
      {variableLabels}

      <div
        style={{
          padding: '8px',
          background: '#faf5ff',
          borderRadius: '8px',
          border: '1px solid #e9d5ff',
          fontSize: '12px',
          color: '#6b21a8',
          marginBottom: '10px',
        }}
      >
        Use variables like:
        <br />
        <strong>{'{{name}}'}</strong>,
        {' '}
        <strong>{'{{email}}'}</strong>
      </div>

      <label
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          fontSize: '13px',
          fontWeight: '500',
        }}
      >
        Template Text

        <textarea
          ref={textareaRef}
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          placeholder="Type your prompt template..."
          style={{
            width: '100%',
            resize: 'none',
            overflow: 'hidden',
            boxSizing: 'border-box',

            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #d1d5db',

            fontSize: '13px',
            lineHeight: '1.5',
            minHeight: '80px',
          }}
        />
      </label>
    </BaseNode>
  );
};