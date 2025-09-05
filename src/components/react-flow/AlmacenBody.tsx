'use client'

import { useState, useCallback } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge, NodeChange, EdgeChange, Connection } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

const initialNodes = [
  { id: 'n1', position: { x: 0, y: 0 }, data: { label: 'Node 1' }, measured: {
    width: 200,
    height: 200,
  }, isConnectable: false},
  { id: 'n2', position: { x: 0, y: 100 }, data: { label: 'Node 2' }, measured: {
    width: 200,
    height: 200,
  }, isConnectable: false},
];
const initialEdges = [{ id: 'n1-n2', source: 'n1', target: 'n2' }];

export default function AlmacenBody() {

  const [nodes, setNodes] = useState(initialNodes);
  const [, setEdges] = useState(initialEdges);

  const onNodesChange = useCallback(
    (changes: NodeChange<{ id: string; position: { x: number; y: number; }; data: { label: string; }; measured: { width: number; height: number; }; isConnectable: boolean; }>[]) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes: EdgeChange<{ id: string; source: string; target: string; }>[]) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  const onConnect = useCallback(
    (params: Connection) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    [],
  );

  return (
    <>
      <div style={{ width: '100%', height: '100%', border: '1px solid #ddd' }} className='bg-white-200'>
        <ReactFlow
          nodes={nodes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
        />
      </div>
    </>
  )
}