'use client';

import { useCallback } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  BackgroundVariant,
  Position,
  Handle,
  NodeProps,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { motion } from 'framer-motion';
import { Lobster, workflowExample } from '@/data/lobsters';

interface WorkflowFlowProps {
  workflow: typeof workflowExample;
  lobsters: Lobster[];
}

// 自定义节点
function WorkflowNode({ data }: NodeProps) {
  const { lobster, action, index } = data as { lobster: Lobster; action: string; index: number };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      className="bg-slate-800 border-2 rounded-xl p-4 min-w-[200px] shadow-lg"
      style={{ borderColor: lobster.color }}
    >
      <Handle type="target" position={Position.Left} className="!bg-slate-600" />
      
      <div className="flex items-center gap-3 mb-2">
        <div 
          className="text-2xl p-2 rounded-lg"
          style={{ backgroundColor: `${lobster.color}20` }}
        >
          {lobster.emoji}
        </div>
        <div>
          <div className="font-bold text-white">{lobster.name}</div>
          <div className="text-xs text-slate-400">{lobster.role}</div>
        </div>
      </div>
      
      <div className="text-sm text-slate-300 bg-slate-900/50 rounded-lg p-2">
        {action}
      </div>
      
      <Handle type="source" position={Position.Right} className="!bg-slate-600" />
    </motion.div>
  );
}

const nodeTypes = {
  workflow: WorkflowNode,
};

export default function WorkflowFlow({ workflow, lobsters }: WorkflowFlowProps) {
  // 创建节点
  const initialNodes = workflow.steps.map((step, index) => {
    const lobster = lobsters.find(l => l.id === step.lobster)!;
    return {
      id: `node-${index}`,
      type: 'workflow',
      position: { x: index * 280, y: 100 },
      data: { lobster, action: step.action, index },
    };
  });

  // 创建边
  const initialEdges = workflow.steps.slice(0, -1).map((_, index) => ({
    id: `edge-${index}`,
    source: `node-${index}`,
    target: `node-${index + 1}`,
    animated: true,
    style: { stroke: '#64748b' },
  }));

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: any) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span>🔄</span>
          {workflow.title}
        </h2>
        <p className="text-slate-400 text-sm">
          拖拽节点查看流程
        </p>
      </div>
      
      <div className="h-[400px] bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          attributionPosition="bottom-left"
        >
          <Controls className="!bg-slate-800 !border-slate-700" />
          <MiniMap 
            className="!bg-slate-800 !border-slate-700"
            nodeColor={(node) => {
              const data = node.data as { lobster: Lobster };
              return data?.lobster?.color || '#64748b';
            }}
          />
          <Background variant={BackgroundVariant.Dots} gap={12} size={1} color="#334155" />
        </ReactFlow>
      </div>

      {/* 流程说明 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
        {workflow.steps.map((step, index) => {
          const lobster = lobsters.find(l => l.id === step.lobster)!;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2 p-2 rounded-lg bg-slate-800/50 border border-slate-700/50"
            >
              <span className="text-lg">{lobster.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-white truncate">{lobster.name}</div>
                <div className="text-xs text-slate-400 truncate">{step.action}</div>
              </div>
              {index < workflow.steps.length - 1 && (
                <span className="text-slate-500">→</span>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
