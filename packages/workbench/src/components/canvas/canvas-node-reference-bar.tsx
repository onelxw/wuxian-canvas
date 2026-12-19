import { FileText, Image as ImageIcon, Images, Music2, Plus, Puzzle, Upload, Video, X } from "lucide-react";
import { DropdownMenu, HoverCard } from "radix-ui";
import { toast } from "sonner";
import { workbenchMessageOptions } from "@workbench/components/ui/sonner";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

import { canvasThemes } from "@workbench/lib/canvas-theme";
import { MediaPlayer } from "@workbench/components/media-player";
import { readNodeResource, useNodeRegistryVersion } from "@workbench/lib/canvas/node-registry";
import { getGroupResourceNodes } from "@workbench/lib/canvas/canvas-resource-references";
import { addImageReferences } from "@workbench/lib/canvas/media-import";
import { normalizeMediaFile } from "@workbench/lib/media-source";
import { getImagePreviewRevision, loadImagePreview, previewUrlFor, subscribeImagePreviews } from "@workbench/services/image-storage";
import { useThemeStore } from "@workbench/stores/use-theme-store";
import { CanvasNodeType } from "@infinite-canvas/shared/canvas/schema/canvas";
import type { CanvasNodeContext, ReadonlyCanvasNode } from "@infinite-canvas/plugin-sdk";
import { nodePreviewImage } from "@infinite-canvas/plugin-sdk/builtin";
import { PluginError, getPluginErrorMessage } from "@infinite-canvas/shared/plugins";
import { executeCommand } from "@workbench/lib/plugins/commands";
import type { ScopeBinding } from "@infinite-canvas/plugin-sdk/runtime";
import { AssetPickerModal } from "./asset-picker-modal";

export function CanvasNodeReferenceBar({ ctx, onDisconnect }: { ctx: CanvasNodeContext; onDisconnect: (fromNodeId: string, toNodeId: string) => void }) {
    const theme = canvasThemes[useThemeStore((state) => state.theme)];
    const { scope } = ctx;
    const trigger = useRef<HTMLButtonElement>(null);
    const fileInput = useRef<HTMLInputElement>(null);
    const [pickerOpen, setPickerOpen] = useState(false);
    useNodeRegistryVersion((state) => state.version);
    const references = ctx.getUpstream().flatMap((sourceNode) => (sourceNode.type === CanvasNodeType.Group ? getGroupResourceNodes(sourceNode.id, ctx.getNodes(), "render", scope) : [sourceNode]).map((node) => ({ node, sourceNodeId: sourceNode.id })));
    const itemClass = "flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm outline-none data-highlighted:bg-accent data-highlighted:text-accent-foreground";
    return (
        <div className="mb-2">
            <div className="mb-1.5 text-[11px] font-medium" style={{ color: theme.node.muted }}>参考内容</div>
            <div className="thin-scrollbar flex min-h-12 gap-2 overflow-x-auto pb-1">
                {references.map(({ node, sourceNodeId }) => <ReferenceItem key={`${sourceNodeId}:${node.id}`} node={node} scope={scope} onRemove={() => onDisconnect(sourceNodeId, ctx.node.id)} />)}
                <DropdownMenu.Root modal={false}>
                    <DropdownMenu.Trigger asChild>
                        <button ref={trigger} type="button" aria-label="添加参考" title="添加参考" className="grid size-12 shrink-0 place-items-center rounded-xl border bg-transparent transition hover:opacity-70" style={{ borderColor: theme.toolbar.border, color: theme.node.muted }}>
                            <Plus className="size-4" />
                        </button>
                    </DropdownMenu.Trigger>
                    <DropdownMenu.Portal container={trigger.current?.closest<HTMLElement>('[role="dialog"]')}>
                        <DropdownMenu.Content side="bottom" align="start" sideOffset={6} collisionPadding={8} data-canvas-shortcuts-ignore data-canvas-no-zoom
                            className="z-[1200] min-w-40 rounded-xl border bg-popover p-1 text-popover-foreground shadow-lg" style={{ borderColor: theme.toolbar.border }}
                            onEscapeKeyDown={(event) => event.stopPropagation()}>
                            <DropdownMenu.Item className={itemClass} onSelect={() => fileInput.current?.click()}>
                                <Upload className="size-4" />上传
                            </DropdownMenu.Item>
                            <DropdownMenu.Item className={itemClass} onSelect={() => { trigger.current?.focus({ preventScroll: true }); setPickerOpen(true); }}>
                                <Images className="size-4" />从资产库选择
                            </DropdownMenu.Item>
                        </DropdownMenu.Content>
                    </DropdownMenu.Portal>
                </DropdownMenu.Root>
            </div>
            <input ref={fileInput} type="file" hidden multiple accept="image/*" onChange={(event) => {
                const files = Array.from(event.currentTarget.files ?? [], normalizeMediaFile);
                event.currentTarget.value = "";
                if (!files.length) return;
                if (files.some((file) => !file.type.startsWith("image/"))) {
                    toast.error("请选择图片文件", workbenchMessageOptions.error);
                    return;
                }
                void addImageReferences(ctx, files, scope.signal).catch((error) => {
                    if (!scope.signal.aborted) toast.error(error instanceof PluginError ? getPluginErrorMessage(error) : "添加参考图失败，请检查图片文件", workbenchMessageOptions.error);
                });
            }} />
            <AssetPickerModal open={pickerOpen} imagesOnly parentSignal={scope.signal} onClose={() => setPickerOpen(false)}
                onInsert={async (asset, signal) => {
                    if (asset.kind !== "image") return false;
                    await addImageReferences(ctx, asset, signal);
                }} />
        </div>
    );
}

function ReferenceItem({ node, scope, onRemove }: { node: ReadonlyCanvasNode; scope: ScopeBinding; onRemove: () => void }) {
    const theme = canvasThemes[useThemeStore((state) => state.theme)];
    useSyncExternalStore(subscribeImagePreviews, getImagePreviewRevision);
    const resource = readNodeResource(node, "render", scope);
    const thumbnail = resource?.kind === "image" ? previewUrlFor(resource.storageKey) : undefined;
    const [failed, setFailed] = useState<string>();
    const trigger = useRef<HTMLDivElement>(null);
    const [popover, setPopover] = useState<AbortController | null>(null);
    useEffect(() => { if (resource?.kind === "image") void loadImagePreview(resource.storageKey); }, [resource?.kind, resource?.storageKey]);
    useEffect(() => () => popover?.abort(), [popover]);
    const Icon = resource?.kind === "image" ? ImageIcon : resource?.kind === "video" ? Video : resource?.kind === "audio" ? Music2 : resource?.kind === "text" ? FileText : Puzzle;
    return (
        <HoverCard.Root openDelay={150} closeDelay={100} open={Boolean(popover)} onOpenChange={(open) => {
            if (open) { if (!popover) setPopover(new AbortController()); }
            else { popover?.abort(); setPopover(null); }
        }}>
            <HoverCard.Trigger asChild><div ref={trigger} tabIndex={0} aria-label={node.title} className="group relative grid size-12 shrink-0 place-items-center rounded-xl border" style={{ background: theme.toolbar.activeBg, borderColor: theme.toolbar.border }}>
                <span className="grid size-full place-items-center overflow-hidden rounded-[inherit]">
                    {thumbnail && thumbnail !== failed ? <img src={thumbnail} alt="" onError={() => setFailed(thumbnail)} className="size-full object-cover" /> : <Icon className="size-4 opacity-65" />}
                </span>
                <button type="button" className="absolute right-0 top-0 grid size-5 place-items-center rounded-full border opacity-0 shadow-sm transition-opacity group-hover:opacity-100 focus-visible:opacity-100" style={{ background: theme.toolbar.panel, borderColor: theme.toolbar.border }} aria-label="断开参考连接" title="断开参考连接" onMouseDown={(event) => event.stopPropagation()} onClick={(event) => { event.stopPropagation(); onRemove(); }}><X className="size-3" /></button>
            </div></HoverCard.Trigger>
            <HoverCard.Portal container={trigger.current?.closest<HTMLElement>('[role="dialog"]')}>
                <HoverCard.Content side="top" align="start" sideOffset={6} collisionPadding={8} data-canvas-shortcuts-ignore data-canvas-no-zoom
                    className="workbench-dialog pointer-events-auto z-[1200] max-w-[calc(100vw-16px)] rounded-lg bg-(--workbench-elevated-panel) p-3 text-(--workbench-elevated-text)">
                    {popover && <ReferencePreview node={node} resource={resource} scope={scope} signal={popover.signal} />}
                </HoverCard.Content>
            </HoverCard.Portal>
        </HoverCard.Root>
    );
}

function ReferencePreview({ node, resource, scope, signal }: { node: ReadonlyCanvasNode; resource: ReturnType<typeof readNodeResource>; scope: ScopeBinding; signal: AbortSignal }) {
    const [failed, setFailed] = useState<string>();
    const resourceSignal = resource?.signal;
    const playbackSignal = useMemo(() => resourceSignal ? AbortSignal.any([resourceSignal, scope.signal, signal]) : signal, [resourceSignal, scope.signal, signal]);
    const preview = resource?.kind === "image" ? previewUrlFor(resource.storageKey) : undefined;
    if (resource?.kind === "image") return <div className="w-72 space-y-2">
        {preview && preview !== failed ? <img src={preview} alt={node.title} onError={() => setFailed(preview)} className="max-h-52 w-full rounded-lg object-contain" /> : <div className="grid h-32 place-items-center"><ImageIcon className="size-6 opacity-50" /></div>}
        <button type="button" className="rounded-md px-2 py-1 text-xs hover:bg-black/5 dark:hover:bg-white/10" onClick={() => {
            void executeCommand(nodePreviewImage, { nodeId: node.id }, { scope, signal: resource.signal }).catch((error) => {
                if (!scope.signal.aborted && !resource.signal.aborted && !(error instanceof PluginError && ["PLUGIN_INACTIVE", "PLUGIN_SCOPE_CLOSED", "PLUGIN_PROJECT_CHANGED"].includes(error.code))) void toast.error(getPluginErrorMessage(error), workbenchMessageOptions.error);
            });
        }}>查看原图</button>
    </div>;
    if ((resource?.kind === "video" || resource?.kind === "audio") && (resource.storageKey || resource.url)) return <MediaPlayer source={{ kind: resource.kind, storageKey: resource.storageKey, url: resource.url, signal: playbackSignal }} className={resource.kind === "video" ? "max-h-52 w-72 rounded-lg" : "w-72"} />;
    return <div className="max-h-52 w-72 overflow-auto whitespace-pre-wrap text-sm">{resource?.text || node.title || "暂无内容"}</div>;
}
