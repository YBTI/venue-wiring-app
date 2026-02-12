'use client';

import React from 'react';
import { Camera, Monitor, Mic, Router, Power, Video } from 'lucide-react';

export const Sidebar = () => {
  const onDragStart = (event: React.DragEvent, deviceType: string, label: string) => {
    event.dataTransfer.setData('application/reactflow', 'device');
    event.dataTransfer.setData('application/deviceType', deviceType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-64 bg-background border-r border-border p-4 flex flex-col gap-4 h-full">
      <h2 className="text-lg font-semibold text-foreground">Device Library</h2>
      <div className="grid grid-cols-2 gap-2">
        <div 
          className="border border-border bg-card p-2 rounded cursor-grab hover:bg-accent hover:text-accent-foreground flex flex-col items-center gap-2"
          onDragStart={(event) => onDragStart(event, 'camera', 'Camera')}
          draggable
        >
          <Camera className="w-6 h-6" />
          <span className="text-xs">Camera</span>
        </div>
        <div 
          className="border border-border bg-card p-2 rounded cursor-grab hover:bg-accent hover:text-accent-foreground flex flex-col items-center gap-2"
          onDragStart={(event) => onDragStart(event, 'monitor', 'Monitor')}
          draggable
        >
          <Monitor className="w-6 h-6" />
          <span className="text-xs">Monitor</span>
        </div>
        <div 
          className="border border-border bg-card p-2 rounded cursor-grab hover:bg-accent hover:text-accent-foreground flex flex-col items-center gap-2"
          onDragStart={(event) => onDragStart(event, 'switcher', 'Switcher')}
          draggable
        >
          <Video className="w-6 h-6" />
          <span className="text-xs">Switcher</span>
        </div>
        <div 
          className="border border-border bg-card p-2 rounded cursor-grab hover:bg-accent hover:text-accent-foreground flex flex-col items-center gap-2"
          onDragStart={(event) => onDragStart(event, 'audio', 'Mixer')}
          draggable
        >
          <Mic className="w-6 h-6" />
          <span className="text-xs">Audio Mixer</span>
        </div>
        <div 
          className="border border-border bg-card p-2 rounded cursor-grab hover:bg-accent hover:text-accent-foreground flex flex-col items-center gap-2"
          onDragStart={(event) => onDragStart(event, 'network', 'Network')}
          draggable
        >
          <Router className="w-6 h-6" />
          <span className="text-xs">Network</span>
        </div>
        <div 
          className="border border-border bg-card p-2 rounded cursor-grab hover:bg-accent hover:text-accent-foreground flex flex-col items-center gap-2"
          onDragStart={(event) => onDragStart(event, 'power', 'Power')}
          draggable
        >
          <Power className="w-6 h-6" />
          <span className="text-xs">Power</span>
        </div>
        <div 
          className="border border-border bg-card p-2 rounded cursor-grab hover:bg-accent hover:text-accent-foreground flex flex-col items-center gap-2"
          onDragStart={(event) => onDragStart(event, 'pc', 'Generic')}
          draggable
        >
          <div className="w-6 h-6 border-2 border-current rounded border-dashed" />
          <span className="text-xs">Generic</span>
        </div>
      </div>
      
      <div className="mt-auto">
        <p className="text-xs text-muted-foreground">Drag and drop items to the canvas.</p>
      </div>
    </aside>
  );
};
