'use client';

import React from 'react';
import { useSheetStore } from '@/store/sheetStore';
import { Download, Upload, Trash2, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Toolbar = () => {
  const { sheets, setSheets } = useSheetStore();

  const onSave = () => {
    // Save the entire sheets array
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(sheets, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href",     dataStr);
    downloadAnchorNode.setAttribute("download", "venue-wiring-project.json");
    document.body.appendChild(downloadAnchorNode); // required for firefox
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const onLoad = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (event.target.files && event.target.files[0]) {
        fileReader.readAsText(event.target.files[0], "UTF-8");
        fileReader.onload = e => {
            if (e.target?.result) {
                try {
                    const loadedSheets = JSON.parse(e.target.result as string);
                    if (Array.isArray(loadedSheets)) {
                        setSheets(loadedSheets);
                    } else {
                        // Handle legacy single-flow files if needed, or error
                        alert("Invalid file format. Expected a project file.");
                    }
                } catch (err) {
                    console.error("Failed to parse JSON", err);
                }
            }
        };
    }
  };

  const onClear = () => {
    // Maybe verify with user?
    if (confirm("Are you sure you want to clear the entire project?")) {
        setSheets([{ id: 'sheet-1', name: 'Sheet 1', nodes: [], edges: [] }]);
    }
  };

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-card border border-border p-2 rounded-md shadow-md flex gap-2 z-10">
      <Button variant="outline" size="sm" onClick={onSave} title="Save to File">
        <Save className="w-4 h-4 mr-2" />
        Save
      </Button>
      <div className="relative">
        <Button variant="outline" size="sm" className="relative" title="Load from File">
            <Upload className="w-4 h-4 mr-2" />
            Load
            <input 
                type="file" 
                onChange={onLoad} 
                className="absolute inset-0 opacity-0 cursor-pointer"
                accept=".json"
            />
        </Button>
      </div>
      <Button variant="destructive" size="sm" onClick={onClear} title="Clear Canvas">
        <Trash2 className="w-4 h-4 mr-2" />
        Clear
      </Button>
    </div>
  );
};
