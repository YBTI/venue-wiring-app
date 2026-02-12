'use client';

import React, { useState } from 'react';
import { useSheetStore } from '@/store/sheetStore';
import { Plus, X, Edit2, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const SheetTabs = () => {
  const { sheets, activeSheetId, setActiveSheet, addSheet, removeSheet, updateSheetName } = useSheetStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  const startEditing = (id: string, currentName: string) => {
    setEditingId(id);
    setEditName(currentName);
  };

  const saveName = (id: string) => {
    if (editName.trim()) {
      updateSheetName(id, editName.trim());
    }
    setEditingId(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter') {
      saveName(id);
    }
  };

  return (
    <div className="flex items-center gap-1 bg-muted/50 border-b border-border px-2 h-10 overflow-x-auto">
      {sheets.map((sheet) => (
        <div
          key={sheet.id}
          className={cn(
            "group flex items-center gap-2 px-3 py-1 rounded-t-md border-t border-x cursor-pointer text-sm select-none min-w-[100px] justify-between relative",
            activeSheetId === sheet.id
              ? "bg-background border-border border-b-background -mb-[1px] font-medium"
              : "bg-muted border-transparent hover:bg-background/50 text-muted-foreground"
          )}
          onClick={() => setActiveSheet(sheet.id)}
        >
          {editingId === sheet.id ? (
            <div className="flex items-center gap-1">
                <Input 
                    value={editName} 
                    onChange={(e) => setEditName(e.target.value)} 
                    onKeyDown={(e) => handleKeyDown(e, sheet.id)}
                    onBlur={() => saveName(sheet.id)}
                    className="h-6 w-20 px-1 py-0 text-xs"
                    autoFocus
                    onClick={(e) => e.stopPropagation()}
                />
            </div>
          ) : (
             <span onDoubleClick={() => startEditing(sheet.id, sheet.name)}>{sheet.name}</span>
          )}

          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {editingId !== sheet.id && (
                <Edit2 
                    className="w-3 h-3 text-muted-foreground hover:text-foreground cursor-pointer" 
                    onClick={(e) => {
                        e.stopPropagation();
                        startEditing(sheet.id, sheet.name);
                    }}
                />
            )}
            {sheets.length > 1 && (
                <X
                className="w-3 h-3 text-muted-foreground hover:text-destructive cursor-pointer"
                onClick={(e) => {
                    e.stopPropagation();
                    removeSheet(sheet.id);
                }}
                />
            )}
          </div>
        </div>
      ))}
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0 rounded-full ml-1"
        onClick={addSheet}
        title="Add Sheet"
      >
        <Plus className="w-4 h-4" />
      </Button>
    </div>
  );
};
