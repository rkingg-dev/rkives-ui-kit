import * as React from "react";
import { Panel, Group, Separator } from "react-resizable-panels";
import { cn } from "@/lib/utils";
import { GripVertical } from "lucide-react";

type PanelGroupProps = React.ComponentProps<typeof Group> & {
  className?: string;
  children?: React.ReactNode;
};

function ResizablePanelGroup({ className, ...props }: PanelGroupProps) {
  return (
    <Group
      className={cn(
        "flex h-full w-full data-[group-direction=vertical]:flex-col",
        className
      )}
      {...props}
    />
  );
}
ResizablePanelGroup.displayName = "ResizablePanelGroup";

type ResizablePanelProps = React.ComponentProps<typeof Panel> & {
  className?: string;
  children?: React.ReactNode;
};

function ResizablePanel({ className, ...props }: ResizablePanelProps) {
  return (
    <Panel className={cn("overflow-hidden", className)} {...props} />
  );
}
ResizablePanel.displayName = "ResizablePanel";

interface ResizableHandleProps extends React.ComponentProps<typeof Separator> {
  withHandle?: boolean;
}

function ResizableHandle({ className, withHandle, ...props }: ResizableHandleProps) {
  return (
    <Separator
      className={cn(
        "relative flex w-px items-center justify-center bg-border after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1 data-[group-direction=vertical]:h-px data-[group-direction=vertical]:w-full data-[group-direction=vertical]:after:left-0 data-[group-direction=vertical]:after:h-1 data-[group-direction=vertical]:after:w-full data-[group-direction=vertical]:after:-translate-y-1/2 data-[group-direction=vertical]:after:translate-x-0 [&[data-group-direction=vertical]>div]:rotate-90",
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className="z-10 flex h-4 w-3 items-center justify-center rounded-sm border border-border bg-card">
          <GripVertical className="h-2.5 w-2.5" />
        </div>
      )}
    </Separator>
  );
}
ResizableHandle.displayName = "ResizableHandle";

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };
