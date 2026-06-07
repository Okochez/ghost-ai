"use client";

import type { ReactNode } from "react";

import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type EditorDialogContentProps = {
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export function EditorDialogContent({
  title,
  description,
  children,
  footer,
  className,
}: EditorDialogContentProps) {
  return (
    <DialogContent
      className={cn(
        "border border-border bg-popover text-popover-foreground shadow-xl",
        className
      )}
    >
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        {description ? (
          <DialogDescription>{description}</DialogDescription>
        ) : null}
      </DialogHeader>

      {children}

      {footer ? <DialogFooter>{footer}</DialogFooter> : null}
    </DialogContent>
  );
}
