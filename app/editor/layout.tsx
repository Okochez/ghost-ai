import type { ReactNode } from "react";

import { EditorLayout } from "@/components/editor/editor-layout";

export default function EditorRouteLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <EditorLayout>{children}</EditorLayout>;
}
