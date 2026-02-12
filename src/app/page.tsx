import { Sidebar } from "@/components/layout/Sidebar";
import { VenueCanvas } from "@/components/canvas/VenueCanvas";
import { Toolbar } from "@/components/layout/Toolbar";
import { SettingsPanel } from "@/components/layout/SettingsPanel";
import { SheetTabs } from "@/components/layout/SheetTabs";
import { ReactFlowProvider } from "@xyflow/react";

export default function Home() {
  return (
    <ReactFlowProvider>
      <div className="flex h-screen w-full flex-row overflow-hidden bg-background">
        <Sidebar />
        <main className="flex-grow h-full relative flex">
          <div className="flex-grow relative h-full flex flex-col">
            <SheetTabs />
            <div className="flex-grow relative w-full h-full">
                <VenueCanvas />
                <Toolbar />
            </div>
          </div>
          <SettingsPanel />
        </main>
      </div>
    </ReactFlowProvider>
  );
}
