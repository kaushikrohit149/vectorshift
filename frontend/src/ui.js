import { useState, useRef, useCallback } from 'react';
import ReactFlow, {
  Controls,
  Background,
  MiniMap
} from 'reactflow';

import { useStore } from './store';
import { shallow } from 'zustand/shallow';

import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { ApiNode } from './nodes/apiNode';
import { EmailNode } from './nodes/emailNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  api: ApiNode,
  email: EmailNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);

  const [reactFlowInstance, setReactFlowInstance] =
    useState(null);

  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
  } = useStore(selector, shallow);

  const getInitNodeData = (
    nodeID,
    type
  ) => {
    return {
      id: nodeID,
      nodeType: type,
    };
  };

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds =
        reactFlowWrapper.current.getBoundingClientRect();

      if (
        event?.dataTransfer?.getData(
          'application/reactflow'
        )
      ) {
        const appData = JSON.parse(
          event.dataTransfer.getData(
            'application/reactflow'
          )
        );

        const type = appData?.nodeType;

        if (
          typeof type === 'undefined' ||
          !type
        ) {
          return;
        }

        const position =
          reactFlowInstance.project({
            x:
              event.clientX -
              reactFlowBounds.left,
            y:
              event.clientY -
              reactFlowBounds.top,
          });

        const nodeID =
          getNodeID(type);

        const newNode = {
          id: nodeID,
          type,
          position,
          data: getInitNodeData(
            nodeID,
            type
          ),
        };

        addNode(newNode);
      }
    },
    [reactFlowInstance]
  );

  const onDragOver = useCallback(
    (event) => {
      event.preventDefault();
      event.dataTransfer.dropEffect =
        'move';
    },
    []
  );

  return (
    <div
      ref={reactFlowWrapper}
      style={{
        width: '100%',
        height: '75vh',
        background: '#f8fafc',
        borderTop: '1px solid #e2e8f0',
      }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        fitView
        connectionLineType="smoothstep"
        defaultEdgeOptions={{
          animated: true,
          style: {
            strokeWidth: 2,
            stroke: '#6366f1',
          },
        }}
      >
        <Background
          color="#cbd5e1"
          gap={20}
          size={1}
        />

        <MiniMap
          zoomable
          pannable
          style={{
            background: '#ffffff',
            border:
              '1px solid #e2e8f0',
            borderRadius: '10px',
          }}
        />

        <Controls
          style={{
            background: '#ffffff',
            borderRadius: '10px',
            border:
              '1px solid #e2e8f0',
          }}
        />
      </ReactFlow>
    </div>
  );
};