import { Handle } from 'reactflow';

export const BaseNode = ({
  title,
  children,
  handles = [],
  width = 260,
  minHeight = 120,
}) => {
  return (
    <div
      style={{
        position: 'relative',
        width,
        minHeight,

        background: '#ffffff',
        border: '1px solid #e5e7eb',
        borderRadius: '14px',

        padding: '14px',

        boxShadow:
          '0 4px 12px rgba(0,0,0,0.08)',

        transition: 'all 0.2s ease',
      }}
    >
      {handles.map((handle, index) => (
        <Handle
          key={index}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={{
            width: 10,
            height: 10,
            background: '#2563eb',
            border: '2px solid white',
            ...handle.style,
          }}
        />
      ))}

      {/* Header */}
      <div
        style={{
          marginBottom: '12px',
          paddingBottom: '8px',
          borderBottom: '1px solid #f1f5f9',
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: '16px',
            fontWeight: '600',
            color: '#1e293b',
          }}
        >
          {title}
        </h3>
      </div>

      {/* Content */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          fontSize: '14px',
          color: '#475569',
        }}
      >
        {children}
      </div>
    </div>
  );
};