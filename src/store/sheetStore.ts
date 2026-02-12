import { create } from 'zustand';
import { Edge, Node } from '@xyflow/react';
import { DeviceNodeType } from '@/components/nodes/DeviceNode';

export type Sheet = {
  id: string;
  name: string;
  nodes: DeviceNodeType[];
  edges: Edge[];
};

type SheetState = {
  sheets: Sheet[];
  activeSheetId: string;
  addSheet: () => void;
  removeSheet: (id: string) => void;
  setActiveSheet: (id: string) => void;
  updateSheet: (id: string, nodes: DeviceNodeType[], edges: Edge[]) => void;
  updateSheetName: (id: string, name: string) => void;
  setSheets: (sheets: Sheet[]) => void; // For loading from file
};

export const useSheetStore = create<SheetState>((set) => ({
  sheets: [{ id: 'sheet-1', name: 'Sheet 1', nodes: [], edges: [] }],
  activeSheetId: 'sheet-1',

  addSheet: () =>
    set((state) => {
      const newId = `sheet-${Date.now()}`;
      return {
        sheets: [
          ...state.sheets,
          { id: newId, name: `Sheet ${state.sheets.length + 1}`, nodes: [], edges: [] },
        ],
        activeSheetId: newId,
      };
    }),

  removeSheet: (id) =>
    set((state) => {
      if (state.sheets.length <= 1) return state; // Don't remove the last sheet
      const newSheets = state.sheets.filter((s) => s.id !== id);
      return {
        sheets: newSheets,
        activeSheetId: state.activeSheetId === id ? newSheets[0].id : state.activeSheetId,
      };
    }),

  setActiveSheet: (id) => set({ activeSheetId: id }),

  updateSheet: (id, nodes, edges) =>
    set((state) => ({
      sheets: state.sheets.map((s) =>
        s.id === id ? { ...s, nodes, edges } : s
      ),
    })),

  updateSheetName: (id, name) =>
    set((state) => ({
      sheets: state.sheets.map((s) =>
        s.id === id ? { ...s, name } : s
      ),
    })),

  setSheets: (sheets) => 
      set({ 
          sheets, 
          activeSheetId: sheets.length > 0 ? sheets[0].id : 'sheet-1' 
      }),
}));
