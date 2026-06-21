import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        background: '#f8fafc',
      }}
    >
      <PipelineToolbar />

      <div
        style={{
          flex: 1,
          padding: '12px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* HEADER */}
        <div
          style={{
            height: '90px',
            background: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '16px 16px 0 0',
            padding: '16px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: '28px',
                fontWeight: 700,
              }}
            >
              AI Pipeline Builder 🌿
            </h2>

            <p
              style={{
                margin: '6px 0 0',
                color: '#6b7280',
              }}
            >
              Create, connect and validate your AI workflows
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              gap: '12px',
            }}
          >

          </div>
        </div>

        {/* CANVAS */}
        <div
          style={{
            flex: 1,
            background: '#fff',
            borderLeft: '1px solid #e5e7eb',
            borderRight: '1px solid #e5e7eb',
            borderBottom: '1px solid #e5e7eb',
            borderRadius: '0 0 16px 16px',
            overflow: 'hidden',
          }}
        >
          <PipelineUI />
        </div>
      </div>

      <SubmitButton />
    </div>
  );
}

export default App;