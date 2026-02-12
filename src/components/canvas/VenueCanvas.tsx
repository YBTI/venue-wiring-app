'use client';

import React, { useCallback, useRef, useState, useEffect } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  ReactFlowProvider,
  Node,
  Panel,
  Position,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import DeviceNode from '@/components/nodes/DeviceNode';
import ColorEdge from '@/components/edges/ColorEdge';
import { DeviceNodeType } from '@/components/nodes/DeviceNode';
import { useSheetStore } from '@/store/sheetStore';

const nodeTypes = {
  device: DeviceNode,
};

const edgeTypes = {
  color: ColorEdge,
};

const initialNodes: DeviceNodeType[] = [];
const initialEdges: Edge[] = [];

let id = 0;
const getId = () => `dndnode_${id++}`;

const getSignalColor = (type: string) => {
  switch (type) {
    case 'video': return '#3b82f6'; // blue-500
    case 'audio': return '#ef4444'; // red-500
    case 'power': return '#eab308'; // yellow-500
    case 'network': return '#64748b'; // slate-500
    default: return '#94a3b8'; // slate-400
  }
};

const getDeviceConfig = (type: string) => {
    switch (type) {
        case 'camera':
            return {
                label: 'Camera',
                deviceType: 'camera',
                handles: [
                    { id: 'video-out', type: 'source', position: Position.Right, label: 'HDMI Out', signalType: 'video' }
                ]
            };
        case 'monitor':
            return {
                label: 'Monitor',
                deviceType: 'monitor',
                handles: [
                    { id: 'video-in', type: 'target', position: Position.Left, label: 'HDMI In', signalType: 'video' }
                ]
            };
        case 'switcher':
            return {
                label: 'Switcher',
                deviceType: 'switcher',
                handles: [
                    { id: 'in-1', type: 'target', position: Position.Left, label: 'In 1', signalType: 'video' },
                    { id: 'in-2', type: 'target', position: Position.Left, label: 'In 2', signalType: 'video' },
                    { id: 'in-3', type: 'target', position: Position.Left, label: 'In 3', signalType: 'video' },
                    { id: 'in-4', type: 'target', position: Position.Left, label: 'In 4', signalType: 'video' },
                    { id: 'pgm', type: 'source', position: Position.Right, label: 'PGM', signalType: 'video' },
                    { id: 'mv', type: 'source', position: Position.Right, label: 'MV', signalType: 'video' },
                ]
            };
        case 'audio':
            return {
                label: 'Audio Mixer',
                deviceType: 'audio',
                handles: [
                    { id: 'mic-1', type: 'target', position: Position.Left, label: 'Mic 1', signalType: 'audio' },
                    { id: 'mic-2', type: 'target', position: Position.Left, label: 'Mic 2', signalType: 'audio' },
                    { id: 'main-out', type: 'source', position: Position.Right, label: 'Main', signalType: 'audio' },
                    { id: 'mon-out', type: 'source', position: Position.Right, label: 'Monitor', signalType: 'audio' },
                ]
            };
        case 'network':
            return {
                label: 'Router',
                deviceType: 'network',
                handles: [
                    { id: 'wan', type: 'target', position: Position.Left, label: 'WAN', signalType: 'network' },
                    { id: 'lan-1', type: 'source', position: Position.Right, label: 'LAN 1', signalType: 'network' },
                    { id: 'lan-2', type: 'source', position: Position.Right, label: 'LAN 2', signalType: 'network' },
                    { id: 'lan-3', type: 'source', position: Position.Right, label: 'LAN 3', signalType: 'network' },
                    { id: 'lan-4', type: 'source', position: Position.Right, label: 'LAN 4', signalType: 'network' },
                ]
            };
        case 'power':
            return {
                label: 'Power Strip',
                deviceType: 'power',
                handles: [
                    { id: 'in', type: 'target', position: Position.Left, label: 'In', signalType: 'power' },
                    { id: 'out-1', type: 'source', position: Position.Right, label: 'Out 1', signalType: 'power' },
                    { id: 'out-2', type: 'source', position: Position.Right, label: 'Out 2', signalType: 'power' },
                ]
            };
        default:
            return {
                label: 'Generic Device',
                deviceType: 'pc',
                handles: []
            };
    }
};

const VenueCanvasContent = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  // Remove local initial state
  const [nodes, setNodes, onNodesChange] = useNodesState<DeviceNodeType>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);
  
  // Store
  const { activeSheetId, sheets, updateSheet } = useSheetStore();

  // 1. Sync FROM store TO local state when active sheet changes
  useEffect(() => {
    const currentSheet = sheets.find(s => s.id === activeSheetId);
    if (currentSheet) {
        setNodes(currentSheet.nodes);
        setEdges(currentSheet.edges);
        // Optional: fitView or restore viewport if needed
    }
  }, [activeSheetId, setNodes, setEdges]); // Don't include sheets to avoid loops, only activeSheetId

  // 2. Sync FROM local state TO store when nodes/edges change
  // Debounce this or just do it on every change?
  // Since updateSheet triggers state update which triggers useEffect above... we need to be careful.
  // Actually, if we update store, store updates, component re-renders.
  // But we typically want to save *after* changes.
  
  // Better approach: When local state changes, update the store.
  // We need to avoid infinite loops.
  // If we update store -> sheets changes -> useEffect triggers -> setNodes -> onNodesChange -> updateSheet -> loop?
  
  // To avoid this, we can assume setNodes/setEdges is enough for visual.
  // We only sync to store when:
  // a) User switches sheet (save current before switch? No, state is lost)
  // b) Constant sync.
  
  // Let's rely on standard React Flow behavior and sync to store on changes.
  useEffect(() => {
    // We only update if the content is different to avoid loops?
    // Or we just update.
    const timer = setTimeout(() => {
        updateSheet(activeSheetId, nodes, edges);
    }, 500); // Debounce store updates
    return () => clearTimeout(timer);
  }, [nodes, edges, activeSheetId, updateSheet]);


  const onConnect = useCallback(
    (params: Connection) => {
        // Find source node and handle to determine color
        const sourceNode = nodes.find(n => n.id === params.source);
        const sourceHandle = sourceNode?.data.handles?.find(h => h.id === params.sourceHandle);
        const signalType = sourceHandle?.signalType || 'mixed';
        const color = getSignalColor(signalType);

        const newEdge: Edge = {
            ...params,
            id: `edge_${Date.now()}`,
            type: 'color',
            data: { color, label: signalType },
            style: { stroke: color, strokeWidth: 2 },
        };
        setEdges((eds) => addEdge(newEdge, eds));
    },
    [nodes, setEdges],
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      const deviceType = event.dataTransfer.getData('application/deviceType'); // Passed from Sidebar

      // check if the dropped element is valid
      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const config = getDeviceConfig(deviceType || 'pc');

      const newNode: DeviceNodeType = {
        id: getId(),
        type: 'device',
        position,
        data: { 
            label: config.label,
            deviceType: config.deviceType as any,
            handles: config.handles as any
        },
      };

      setNodes((nds) => nds.concat(newNode as DeviceNodeType));
    },
    [reactFlowInstance, setNodes],
  );

  return (
    <div className="flex-grow h-full w-full" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        fitView
      >
        <Controls />
        <MiniMap />
        <Background gap={12} size={1} />
        <Panel position="top-right" className="bg-card p-2 rounded shadow border border-border">
            <div className="text-xs text-muted-foreground">Active: {activeSheetId}</div>
        </Panel>
      </ReactFlow>
    </div>
  );
};

export const VenueCanvas = () => (
    <VenueCanvasContent />
);
