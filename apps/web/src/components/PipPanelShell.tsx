import { PipWrapper, usePipContext } from "@pip-it-up/react";
import { T, useGT, Var } from "gt-react";
import { PictureInPicture2Icon, Undo2Icon } from "lucide-react";
import { useState, type ReactNode } from "react";

import { OwnerWindowContext } from "../lib/ownerWindow";
import { cn } from "../lib/utils";
import { PortalContainerContext } from "./ui/portal-container";

interface PipPanelShellProps {
  readonly id: string;
  readonly panelTitle: string;
  readonly className?: string;
  readonly controlsClassName?: string;
  readonly children: ReactNode;
}

function PipPanelInner({
  panelTitle,
  className,
  controlsClassName,
  onToggle,
  children,
}: {
  readonly panelTitle: string;
  readonly className?: string;
  readonly controlsClassName?: string;
  readonly onToggle: () => void;
  readonly children: ReactNode;
}) {
  const gt = useGT();
  const { isInsidePip, pipWindow, portalContainer } = usePipContext();

  return (
    <OwnerWindowContext value={pipWindow}>
      <PortalContainerContext value={portalContainer}>
        <div
          data-pip-inside={isInsidePip ? "true" : undefined}
          className={cn(
            "relative flex h-full min-h-0 w-full min-w-0 flex-1 flex-col bg-background text-foreground",
            isInsidePip &&
              "[&_[data-thread-details-card]]:hidden [&_[data-thread-terminal-drawer]]:!h-full [&_[data-thread-terminal-drawer]]:flex-1",
            className,
          )}
        >
          {!isInsidePip ? (
            <div
              className={cn(
                "pointer-events-auto absolute top-2 right-2 z-50 flex items-center gap-1 rounded-md border border-border/80 bg-background/95 px-1 py-0.5 text-xs shadow-sm backdrop-blur-sm [-webkit-app-region:no-drag]",
                controlsClassName,
              )}
            >
              <button
                type="button"
                aria-label={gt`Pop out ${{ panelTitle }} in PiP`}
                onClick={(event) => {
                  event.stopPropagation();
                  onToggle();
                }}
                className="inline-flex cursor-pointer items-center justify-center rounded p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground [-webkit-app-region:no-drag]"
              >
                <PictureInPicture2Icon className="size-3.5" />
              </button>
            </div>
          ) : null}
          {children}
        </div>
      </PortalContainerContext>
    </OwnerWindowContext>
  );
}

export function PipPanelShell({
  id,
  panelTitle,
  className,
  controlsClassName,
  children,
}: PipPanelShellProps) {
  const [open, setOpen] = useState(false);

  return (
    <PipWrapper
      id={id}
      open={open}
      onOpenChange={setOpen}
      layout="fluid"
      matchOriginSize
      copyStyles="sync"
      originClassName="h-full w-full"
      className="h-full w-full"
      electron={{
        dragHeader: true,
        dragHeaderTitle: panelTitle,
      }}
      placeholder={
        <div className="flex h-full min-h-24 w-full flex-col items-center justify-center gap-2 rounded-md border border-dashed border-border bg-muted/30 p-4 text-center text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5 font-medium text-foreground">
            <PictureInPicture2Icon className="size-3.5" />
            <span>
              <T>
                <Var>{panelTitle}</Var> is floating in PiP
              </T>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent"
          >
            <Undo2Icon className="size-3" />
            <span>
              <T>Dock back</T>
            </span>
          </button>
        </div>
      }
    >
      <PipPanelInner
        panelTitle={panelTitle}
        className={className}
        controlsClassName={controlsClassName}
        onToggle={() => setOpen((prev) => !prev)}
      >
        {children}
      </PipPanelInner>
    </PipWrapper>
  );
}
