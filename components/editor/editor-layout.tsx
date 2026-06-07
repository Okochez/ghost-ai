"use client";

import { type ReactNode, useState } from "react";

import { Dialog } from "@/components/ui/dialog";
import { EditorDialogContent } from "@/components/editor/editor-dialog-content";
import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectSidebar } from "@/components/editor/project-sidebar";

type EditorLayoutProps = {
  children: ReactNode;
};

export function EditorLayout({ children }: EditorLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <EditorNavbar
        isSidebarOpen={isSidebarOpen}
        onSidebarToggle={() => setIsSidebarOpen((isOpen) => !isOpen)}
      />
      <ProjectSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="min-h-0 flex-1">{children}</main>

      <Dialog open={false}>
        <EditorDialogContent
          title="Editor dialog"
          description="Reusable editor dialog pattern."
        />
      </Dialog>
    </div>
  );
}
