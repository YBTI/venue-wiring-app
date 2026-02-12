import React, { memo } from 'react';
import { Handle, Position, Node, NodeProps } from '@xyflow/react';
import { cn } from '@/lib/utils';
import { Camera, Monitor, Video, Mic, Router, Power, Laptop } from 'lucide-react';

export type HandleData = {
  id: string;
  type: 'source' | 'target';
  position: Position;
  label?: string;
  signalType: 'video' | 'audio' | 'power' | 'network' | 'mixed';
};

export type DeviceNodeData = {
  label: string;
  deviceType: 'camera' | 'monitor' | 'switcher' | 'audio' | 'network' | 'power' | 'pc';
  handles?: HandleData[];
  color?: string;
};

export type DeviceNodeType = Node<DeviceNodeData, 'device'>;

const iconMap = {
  camera: Camera,
  monitor: Monitor,
  switcher: Video,
  audio: Mic,
  network: Router,
  power: Power,
  pc: Laptop
};

const getHandleColor = (type: string) => {
  switch (type) {
    case 'video': return 'bg-blue-500';
    case 'audio': return 'bg-red-500';
    case 'power': return 'bg-yellow-500';
    case 'network': return 'bg-gray-500';
    default: return 'bg-gray-400';
  }
};

const DeviceNode = ({ data, selected }: NodeProps<DeviceNodeType>) => {
  const Icon = iconMap[data.deviceType] || Monitor;

  return (
    <div 
      className={cn(
        "bg-card border-2 rounded-md shadow-sm min-w-[150px] p-2 transition-colors",
        selected ? "border-primary" : "border-border"
      )}
      style={{
        backgroundColor: data.color || undefined
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-black/10 pb-2 mb-2">
        <Icon className="w-4 h-4 text-foreground/70" />
        <span className="font-semibold text-sm">{data.label}</span>
      </div>

      {/* Body / Active Area */}
      <div className="relative py-2 min-h-[40px] flex flex-col gap-1">
        {/* Handles will be absolute positioned relative to this or structured in lists */}
        {/* Using standard Handle components with absolute positioning or flex setup */}
        
        {data.handles?.map((handle) => (
          <div key={handle.id} className="relative h-6 flex items-center w-full">
            <Handle
              id={handle.id}
              type={handle.type}
              position={handle.position}
              className={cn(
                "w-3 h-3 border-2 border-background",
                getHandleColor(handle.signalType)
              )}
              style={handle.position === Position.Left ? { left: -14 } : { right: -14 }}
            />
            <span className={cn(
              "text-[10px] text-foreground/80 absolute",
              handle.position === Position.Left ? "left-0" : "right-0"
            )}>
              {handle.label}
            </span>
          </div>
        ))}
        {(!data.handles || data.handles.length === 0) && (
            <div className="text-[10px] text-muted-foreground text-center italic">No ports</div>
        )}
      </div>
    </div>
  );
};

export default memo(DeviceNode);
