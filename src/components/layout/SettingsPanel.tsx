'use client';

import React, { useEffect, useState } from 'react';
import { useReactFlow, useNodes, Node } from '@xyflow/react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { DeviceNodeType, DeviceNodeData, HandleData } from '@/components/nodes/DeviceNode';
import { Plus, X } from 'lucide-react';

const pastelColors = [
  '#ffadad', // Red
  '#ffd6a5', // Orange
  '#fdffb6', // Yellow
  '#caffbf', // Green
  '#9bf6ff', // Cyan
  '#a0c4ff', // Blue
  '#bdb2ff', // Purple
  '#ffc6ff', // Pink
  '#fffffc', // White
];

const signalTypes = ['video', 'audio', 'network', 'power'] as const;

export const SettingsPanel = () => {
  const { setNodes } = useReactFlow();
  const nodes = useNodes();
  // We need to find the single selected node. 
  // If multiple are selected, we might disable or pick the first one.
  const selectedNode = nodes.find((n) => n.selected) as DeviceNodeType | undefined;

  const [label, setLabel] = useState('');
  const [color, setColor] = useState('');

  // Sync state with selected node
  useEffect(() => {
    if (selectedNode) {
      setLabel(selectedNode.data.label);
      setColor(selectedNode.data.color || '');
    }
  }, [selectedNode]);

  if (!selectedNode) {
    return (
      <aside className="w-80 bg-background border-l border-border p-4 h-full overflow-y-auto">
        <div className="text-sm text-muted-foreground text-center mt-10">
          Select a device to edit settings.
        </div>
      </aside>
    );
  }

  const updateNodeData = (newData: Partial<DeviceNodeData>) => {
    setNodes((nds) =>
      nds.map((n) => {
        if (n.id === selectedNode.id) {
          return {
            ...n,
            data: { ...n.data, ...newData },
          };
        }
        return n;
      })
    );
  };

  const handleLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newLabel = e.target.value;
    setLabel(newLabel);
    updateNodeData({ label: newLabel });
  };

  const handleColorSelect = (c: string) => {
    setColor(c);
    updateNodeData({ color: c });
  };

  const addHandle = (type: 'source' | 'target', signalType: HandleData['signalType']) => {
    const newHandle: HandleData = {
      id: `handle-${Date.now()}`,
      type,
      position: type === 'source' ? 'right' as any : 'left' as any,
      label: 'New Port',
      signalType,
    };
    const currentHandles = selectedNode.data.handles || [];
    updateNodeData({ handles: [...currentHandles, newHandle] });
  };

  const removeHandle = (handleId: string) => {
    const currentHandles = selectedNode.data.handles || [];
    updateNodeData({ handles: currentHandles.filter(h => h.id !== handleId) });
  };

  const updateHandleLabel = (handleId: string, newLabel: string) => {
    const currentHandles = selectedNode.data.handles || [];
    updateNodeData({
        handles: currentHandles.map(h => h.id === handleId ? { ...h, label: newLabel } : h)
    });
  }

  return (
    <aside className="w-80 bg-background border-l border-border p-4 h-full overflow-y-auto flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold mb-4">Settings</h2>
        
        {/* Label */}
        <div className="grid w-full max-w-sm items-center gap-1.5 mb-4">
          <Label htmlFor="label">Name</Label>
          <Input 
            id="label" 
            value={label} 
            onChange={handleLabelChange} 
          />
        </div>

        {/* Color Picker */}
        <div className="grid w-full max-w-sm items-center gap-1.5 mb-4">
          <Label>Background Color</Label>
          <div className="flex flex-wrap gap-2">
            {pastelColors.map((c) => (
              <button
                key={c}
                className={`w-6 h-6 rounded-full border ${color === c ? 'border-foreground ring-2 ring-offset-1 ring-primary' : 'border-border'}`}
                style={{ backgroundColor: c }}
                onClick={() => handleColorSelect(c)}
                title={c}
              />
            ))}
             <button
                className={`w-6 h-6 rounded-full border bg-white flex items-center justify-center text-[10px] ${color === '' ? 'border-foreground ring-2 ring-primary' : 'border-border'}`}
                onClick={() => handleColorSelect('')}
                title="None"
              >
                X
              </button>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <h3 className="text-sm font-semibold mb-3">Ports (Inputs/Outputs)</h3>
        
        <div className="space-y-2">
            {selectedNode.data.handles?.map(handle => (
                <div key={handle.id} className="flex items-center gap-2 text-xs bg-card border border-border p-2 rounded">
                    <div className={`w-2 h-2 rounded-full ${handle.type === 'target' ? 'bg-blue-400' : 'bg-green-400'}`} title={handle.type} />
                    <Input 
                        className="h-6 text-xs px-1 py-0" 
                        value={handle.label}
                        onChange={(e) => updateHandleLabel(handle.id, e.target.value)}
                    />
                    <span className="text-[10px] text-muted-foreground w-12">{handle.signalType}</span>
                    <button 
                        onClick={() => removeHandle(handle.id)}
                        className="text-muted-foreground hover:text-destructive"
                    >
                        <X className="w-3 h-3" />
                    </button>
                </div>
            ))}
        </div>

        <div className="grid grid-cols-2 gap-2 mt-4">
            <Button variant="outline" size="sm" onClick={() => addHandle('target', 'video')} className="text-xs h-7">
                <Plus className="w-3 h-3 mr-1" /> In (Video)
            </Button>
            <Button variant="outline" size="sm" onClick={() => addHandle('source', 'video')} className="text-xs h-7">
                 <Plus className="w-3 h-3 mr-1" /> Out (Video)
            </Button>
            <Button variant="outline" size="sm" onClick={() => addHandle('target', 'audio')} className="text-xs h-7">
                 <Plus className="w-3 h-3 mr-1" /> In (Audio)
            </Button>
            <Button variant="outline" size="sm" onClick={() => addHandle('source', 'audio')} className="text-xs h-7">
                 <Plus className="w-3 h-3 mr-1" /> Out (Audio)
            </Button>
        </div>
      </div>
    </aside>
  );
};
