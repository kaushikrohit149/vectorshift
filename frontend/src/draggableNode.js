const colors = {
  customInput: '#EEF4FF',
  llm: '#FFF8E7',
  text: '#F4EEFF',
  api: '#EEFDF8',
  email: '#FFF1F2',
  customOutput: '#EEFDF3',
};

export const DraggableNode = ({
  type,
  label,
}) => {
  const onDragStart = (
    event,
    nodeType
  ) => {
    event.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify({
        nodeType,
      })
    );

    event.dataTransfer.effectAllowed =
      'move';
  };

  return (
    <div
      draggable
      onDragStart={(e) =>
        onDragStart(e, type)
      }
      style={{
        background: colors[type],
        borderRadius: '12px',
        padding: '14px',
        cursor: 'grab',
        fontWeight: 600,
        border: '1px solid rgba(0,0,0,0.04)',
      }}
    >
      {label}
    </div>
  );
};