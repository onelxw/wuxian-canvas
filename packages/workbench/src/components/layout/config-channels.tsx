import { Button } from "@infinite-canvas/plugin-sdk/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@infinite-canvas/plugin-sdk/ui/select";
import { ExternalLink, Plus, Trash2 } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { ModelChannel } from "@infinite-canvas/shared/channels";
import { createModelGroup, updateChannels, useConfigStore } from "@workbench/stores/use-config-store";
import { FadeContent, MOTION_TAB_SPRING } from "@workbench/components/ui/react-bits";
import { workbenchMessageOptions } from "@workbench/components/ui/sonner";
import { ChannelEditorPanel } from "./channel-editor-panel";
import { ChannelRemoveConfirmation } from "./channel-remove-confirmation";
import styles from "./app-config-modal.module.css";
import "./config-network.css";

export function ConfigChannels({ signal }: { signal: AbortSignal }) {
    const channel = useConfigStore((state) => state.config.channels[0]);
    const requestedGroupId = useConfigStore((state) => state.configSelection.groupId);
    const [hoveredGroupId, setHoveredGroupId] = useState<string | null>(null);
    const group = channel.groups.find((item) => item.id === requestedGroupId) ?? channel.groups[0];
    const updateChannel = (next: ModelChannel) => {
        if (signal.aborted) return;
        void updateChannels([next]).catch(() => {
            if (!signal.aborted) toast.error("渠道尚未保存，请检查连接后重新修改，或刷新后重试。", { ...workbenchMessageOptions.error, id: "channel-save" });
        });
    };
    const chooseGroup = (groupId?: string) => useConfigStore.setState({ configSelection: { tab: "builtin:channels", groupId } });
    const addGroup = () => {
        const next = createModelGroup({ name: `分组 ${channel.groups.length + 1}` });
        updateChannel({ ...channel, groups: [...channel.groups, next] });
        chooseGroup(next.id);
    };
    const deleteGroup = (id: string) => {
        const groups = channel.groups.filter((item) => item.id !== id);
        updateChannel({ ...channel, groups });
        if (group.id === id) chooseGroup(groups[0]?.id);
    };

    return <div className={`${styles.channels} flex min-h-0 min-w-0 flex-1 flex-col`}>
        <dl className="m-0 flex shrink-0 flex-wrap items-center gap-x-8 gap-y-2 border-b border-(--channel-line) px-4 py-3 text-sm">
            <div className="flex items-center gap-2">
                <dt className="text-xs text-(--channel-secondary)">渠道名称</dt>
                <dd className="m-0">
                    <a href={channel.baseUrl} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1 rounded-sm font-semibold underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                        {channel.name}<ExternalLink aria-hidden className="size-3.5" />
                    </a>
                </dd>
            </div>
            <div className="flex min-w-0 items-center gap-2">
                <dt className="shrink-0 text-xs text-(--channel-secondary)">服务地址</dt>
                <dd className="m-0 select-text [overflow-wrap:anywhere]">{channel.baseUrl}</dd>
            </div>
        </dl>
        <div data-channel-navigation className="settings-network generation-workspace-controls shrink-0 border-b border-(--channel-line) p-3 lg:hidden">
            <div className="mb-2 flex items-center justify-between text-xs"><span>Key 分组</span><Button type="button" variant="ghost" size="xs" className="w-6 px-0!" aria-label="新增分组" onClick={addGroup}><Plus aria-hidden className="size-3.5" /></Button></div>
            <div className="flex items-center gap-2">
                <Select value={group.id} onValueChange={chooseGroup}>
                    <SelectTrigger aria-label="选择 Key 分组" className={styles.channelSelect}><SelectValue placeholder="选择分组" /></SelectTrigger>
                    <SelectContent>{channel.groups.map((item) => <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>)}</SelectContent>
                </Select>
                <RemoveGroupButton key={group.id} name={group.name} onConfirm={() => deleteGroup(group.id)} />
            </div>
        </div>
        <div className="flex min-h-0 flex-1">
            <div data-channel-navigation className="settings-network generation-workspace-controls hidden w-40 shrink-0 flex-col border-r border-(--channel-line) lg:flex">
                <div className="flex h-14 shrink-0 items-center justify-between px-4"><h2 className="m-0 text-sm font-semibold">Key 分组</h2><Button type="button" variant="ghost" size="xs" className="w-6 px-0!" aria-label="新增分组" title="新增分组" onClick={addGroup}><Plus aria-hidden className="size-4" /></Button></div>
                <LayoutGroup id="config-groups">
                    <div className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-2 pb-3" onMouseLeave={() => setHoveredGroupId(null)}>
                        {channel.groups.map((item) => {
                            const active = group.id === item.id;
                            return <div key={item.id} className={styles.channelOption} data-active={active} onMouseEnter={() => setHoveredGroupId(item.id)}>
                                <AnimatePresence>
                                    {hoveredGroupId === item.id && !active ? <motion.span layoutId="config-group-hover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ layout: MOTION_TAB_SPRING, opacity: { duration: 0.14 } }} aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-lg bg-foreground/[0.04]" /> : null}
                                </AnimatePresence>
                                {active ? <motion.span layoutId="config-group-active" transition={MOTION_TAB_SPRING} aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-lg bg-(--settings-hover)" /> : null}
                                <button type="button" className={`${styles.channelName} relative cursor-pointer py-2 text-left text-sm`} aria-current={active} title={item.name} onClick={() => chooseGroup(item.id)}>{item.name}</button>
                                <RemoveGroupButton compact name={item.name} onConfirm={() => deleteGroup(item.id)} />
                            </div>;
                        })}
                    </div>
                </LayoutGroup>
            </div>
            <FadeContent key={group.id} y={5} duration={0.18} className="min-h-0 min-w-0 flex-1">
                <ChannelEditorPanel channel={channel} groupId={group.id} onChange={updateChannel} />
            </FadeContent>
        </div>
    </div>;
}

function RemoveGroupButton({ name, compact, onConfirm }: { name: string; compact?: boolean; onConfirm: () => void }) {
    return <ChannelRemoveConfirmation question={`删除分组「${name}」及其中的模型？`} onConfirm={onConfirm}>
        <Button type="button" variant="ghost" size={compact ? "xs" : "default"} aria-label={`删除分组 ${name}`} title="删除分组"
            className={`${styles.channelDelete} ${compact ? "w-6" : "w-8"} px-0!`}><Trash2 aria-hidden className={compact ? "size-3.5" : "size-4"} /></Button>
    </ChannelRemoveConfirmation>;
}
