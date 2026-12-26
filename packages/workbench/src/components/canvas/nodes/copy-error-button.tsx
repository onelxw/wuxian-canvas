import { Copy } from "lucide-react";
import type { ReadonlyCanvasNode } from "@infinite-canvas/plugin-sdk";
import { useCopyText } from "@workbench/hooks/use-copy-text";
import { buildNodeErrorDebugText } from "@workbench/lib/canvas/node-error-debug";

type CopyErrorButtonProps = {
    node: ReadonlyCanvasNode;
    projectId?: string;
    slotId?: string;
    iconOnly?: boolean;
    theme: { node: { text: string } };
};

export function CopyErrorButton({ node, projectId, slotId, iconOnly, theme }: CopyErrorButtonProps) {
    const copyText = useCopyText();
    return (
        <button type="button" title="复制错误信息" aria-label="复制错误信息"
            className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-md px-2 text-xs font-medium hover:bg-black/5 dark:hover:bg-white/10"
            style={{ color: theme.node.text }}
            onMouseDown={(event) => event.stopPropagation()}
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => {
                event.stopPropagation();
                void copyText(buildNodeErrorDebugText(node, { projectId, slotId }), "错误信息已复制");
            }}>
            <Copy className="size-3.5" />
            {!iconOnly && "复制错误信息"}
        </button>
    );
}
