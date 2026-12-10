import React, { useEffect, useState } from 'react';
import { GripVertical, Move, Pencil } from 'lucide-react';

const PREVIEW_CHANNEL = '3axial-cms-preview-v1';

interface BoxRect {
  top: number;
  left: number;
  width: number;
  height: number;
  label: string;
  field: string;
  canDrag: boolean;
}

interface DropIndicator {
  top: number;
  left: number;
  width: number;
  height: number;
  label: string;
}

interface DragState {
  kind: 'item' | 'section';
  listPath?: string;
  fromIndex?: number;
  fromSection?: string;
  label: string;
  startX: number;
  startY: number;
  clientX: number;
  clientY: number;
  active: boolean;
  targetIndex?: number;
  targetSection?: string;
  targetLabel?: string;
  dropBox?: DropIndicator | null;
}

function readEditableMeta(el: HTMLElement | null) {
  const editEl = el?.closest<HTMLElement>('[data-edit-section]');
  const dragItemEl = el?.closest<HTMLElement>('[data-drag-list]');
  const dragSectionEl = el?.closest<HTMLElement>('[data-drag-section]');
  const primary = dragItemEl ?? editEl ?? dragSectionEl;
  if (!primary) return null;

  const section = editEl?.dataset.editSection ?? (dragSectionEl ? 'home' : '');
  const group = editEl?.dataset.editGroup ?? section;
  const label =
    dragItemEl?.dataset.dragLabel ??
    editEl?.dataset.editLabel ??
    dragSectionEl?.dataset.dragLabel ??
    'Editable Element';
  const field = editEl?.dataset.editField ?? 'Click to edit or drag to reorder';

  return {
    target: primary,
    section: section || 'home',
    group: group || 'home-hero',
    label,
    field,
    dragItemEl,
    dragSectionEl,
  };
}

/**
 * Interactive Preview Inspector + Visual Drag-and-Drop Overlay for ?cmsPreview=draft:
 * - Short click selects the card, item, or section in Admin Studio.
 * - Dragging any card moves & swaps it within its grid/list cleanly.
 * - Dragging a page section reorders sections vertically on the page.
 */
export const PreviewInspectorOverlay: React.FC = () => {
  const [inspectEnabled, setInspectEnabled] = useState(true);
  const [hoverBox, setHoverBox] = useState<BoxRect | null>(null);
  const [selectedBox, setSelectedBox] = useState<BoxRect | null>(null);
  const [dragState, setDragState] = useState<DragState | null>(null);

  useEffect(() => {
    const ch = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(PREVIEW_CHANNEL) : null;
    if (ch) {
      ch.onmessage = (ev: MessageEvent) => {
        if (ev.data?.type === 'INSPECTOR_MODE') {
          setInspectEnabled(Boolean(ev.data.enabled));
          if (!ev.data.enabled) {
            setHoverBox(null);
            setSelectedBox(null);
            setDragState(null);
          }
        }
      };
    }

    const toBox = (target: HTMLElement, label: string, field: string, canDrag: boolean): BoxRect => {
      const r = target.getBoundingClientRect();
      return {
        top: r.top,
        left: r.left,
        width: r.width,
        height: r.height,
        label,
        field,
        canDrag,
      };
    };

    let activeDrag: DragState | null = null;
    let suppressNextClick = false;

    const findDropTarget = (x: number, y: number, current: DragState) => {
      const el = document.elementFromPoint(x, y) as HTMLElement | null;
      if (!el) return null;

      if (current.kind === 'item' && current.listPath) {
        const candidate = el.closest<HTMLElement>(`[data-drag-list="${CSS.escape(current.listPath)}"]`);
        if (candidate) {
          const idx = Number(candidate.dataset.dragIndex);
          if (!Number.isNaN(idx) && idx !== current.fromIndex) {
            const r = candidate.getBoundingClientRect();
            return {
              index: idx,
              label: candidate.dataset.dragLabel ?? `Position #${idx + 1}`,
              box: { top: r.top, left: r.left, width: r.width, height: r.height, label: candidate.dataset.dragLabel ?? '' },
            };
          }
        }
      } else if (current.kind === 'section' && current.fromSection) {
        const candidate = el.closest<HTMLElement>('[data-drag-section]');
        if (candidate && candidate.dataset.dragSection && candidate.dataset.dragSection !== current.fromSection) {
          const r = candidate.getBoundingClientRect();
          return {
            section: candidate.dataset.dragSection,
            label: candidate.dataset.dragLabel ?? candidate.dataset.dragSection,
            box: { top: r.top, left: r.left, width: r.width, height: r.height, label: candidate.dataset.dragLabel ?? '' },
          };
        }
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!inspectEnabled || e.button !== 0) return;
      const meta = readEditableMeta(e.target as HTMLElement | null);
      if (!meta) return;

      const listPath = meta.dragItemEl?.dataset.dragList;
      const idxRaw = meta.dragItemEl?.dataset.dragIndex;
      const dragSection = meta.dragSectionEl?.dataset.dragSection;

      if (listPath && idxRaw !== undefined) {
        activeDrag = {
          kind: 'item',
          listPath,
          fromIndex: Number(idxRaw),
          label: meta.label,
          startX: e.clientX,
          startY: e.clientY,
          clientX: e.clientX,
          clientY: e.clientY,
          active: false,
        };
      } else if (dragSection) {
        activeDrag = {
          kind: 'section',
          fromSection: dragSection,
          label: meta.dragSectionEl?.dataset.dragLabel ?? meta.label,
          startX: e.clientX,
          startY: e.clientY,
          clientX: e.clientX,
          clientY: e.clientY,
          active: false,
        };
      } else {
        activeDrag = null;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!inspectEnabled) return;

      if (activeDrag) {
        const dist = Math.hypot(e.clientX - activeDrag.startX, e.clientY - activeDrag.startY);
        if (dist >= 8) {
          activeDrag.active = true;
          suppressNextClick = true;
        }
        if (activeDrag.active) {
          activeDrag.clientX = e.clientX;
          activeDrag.clientY = e.clientY;
          const hit = findDropTarget(e.clientX, e.clientY, activeDrag);
          activeDrag.targetIndex = hit && 'index' in hit ? hit.index : undefined;
          activeDrag.targetSection = hit && 'section' in hit ? hit.section : undefined;
          activeDrag.targetLabel = hit?.label;
          activeDrag.dropBox = hit?.box ?? null;
          setDragState({ ...activeDrag });
          setHoverBox(null);
          return;
        }
      }

      const meta = readEditableMeta(e.target as HTMLElement | null);
      if (!meta) {
        setHoverBox(null);
        return;
      }
      const canDrag = Boolean(meta.dragItemEl?.dataset.dragList || meta.dragSectionEl?.dataset.dragSection);
      setHoverBox(toBox(meta.target, meta.label, meta.field, canDrag));
    };

    const finishDrag = () => {
      if (!activeDrag) return;
      const finished = activeDrag;
      activeDrag = null;
      setDragState(null);

      if (!finished.active) return;

      try {
        const out = new BroadcastChannel(PREVIEW_CHANNEL);
        if (
          finished.kind === 'item' &&
          finished.listPath &&
          finished.fromIndex !== undefined &&
          finished.targetIndex !== undefined &&
          finished.fromIndex !== finished.targetIndex
        ) {
          out.postMessage({
            type: 'REORDER_ITEMS',
            listPath: finished.listPath,
            fromIndex: finished.fromIndex,
            toIndex: finished.targetIndex,
            label: finished.label,
          });
        } else if (
          finished.kind === 'section' &&
          finished.fromSection &&
          finished.targetSection &&
          finished.fromSection !== finished.targetSection
        ) {
          out.postMessage({
            type: 'REORDER_HOME_SECTION',
            fromSection: finished.fromSection,
            toSection: finished.targetSection,
            label: finished.label,
          });
        }
        out.close();
      } catch {
        // ignore channel errors
      }
    };

    const onClick = (e: MouseEvent) => {
      if (!inspectEnabled) return;
      if (suppressNextClick) {
        suppressNextClick = false;
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      const meta = readEditableMeta(e.target as HTMLElement | null);
      if (!meta) return;

      e.preventDefault();
      e.stopPropagation();

      const canDrag = Boolean(meta.dragItemEl?.dataset.dragList || meta.dragSectionEl?.dataset.dragSection);
      setSelectedBox(toBox(meta.target, meta.label, meta.field, canDrag));

      try {
        const out = new BroadcastChannel(PREVIEW_CHANNEL);
        out.postMessage({
          type: 'SELECT_ELEMENT',
          section: meta.section,
          group: meta.group,
          label: meta.label,
          field: meta.field,
          dragList: meta.dragItemEl?.dataset.dragList,
          dragIndex:
            meta.dragItemEl?.dataset.dragIndex !== undefined
              ? Number(meta.dragItemEl.dataset.dragIndex)
              : undefined,
          dragSection: meta.dragSectionEl?.dataset.dragSection,
        });
        out.close();
      } catch {
        // ignore channel errors
      }
    };

    const clearOnScroll = () => setHoverBox(null);

    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('pointermove', onPointerMove, true);
    window.addEventListener('pointerup', finishDrag, true);
    window.addEventListener('pointercancel', finishDrag, true);
    document.addEventListener('click', onClick, true);
    window.addEventListener('scroll', clearOnScroll, true);

    return () => {
      ch?.close();
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('pointermove', onPointerMove, true);
      window.removeEventListener('pointerup', finishDrag, true);
      window.removeEventListener('pointercancel', finishDrag, true);
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('scroll', clearOnScroll, true);
    };
  }, [inspectEnabled]);

  if (!inspectEnabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9998]" aria-hidden="true">
      {/* Hover dashed outline + click / drag badge */}
      {hoverBox && !dragState && (
        <div
          style={{
            top: Math.max(0, hoverBox.top),
            left: Math.max(0, hoverBox.left),
            width: hoverBox.width,
            height: hoverBox.height,
          }}
          className="fixed border-2 border-dashed border-[#0099ff] bg-[#0099ff]/[0.04] transition-all duration-75"
        >
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-br-lg bg-[#0099ff] text-white text-[10px] font-mono font-bold shadow-md max-w-full truncate">
            {hoverBox.canDrag ? <GripVertical className="w-3 h-3 shrink-0" /> : <Pencil className="w-3 h-3 shrink-0" />}
            <span className="truncate">
              {hoverBox.canDrag ? `Click to edit · Drag to move: ${hoverBox.label}` : `Click to edit: ${hoverBox.label}`}
            </span>
          </div>
        </div>
      )}

      {/* Selected locked highlight */}
      {selectedBox && !dragState && (
        <div
          style={{
            top: Math.max(0, selectedBox.top),
            left: Math.max(0, selectedBox.left),
            width: selectedBox.width,
            height: selectedBox.height,
          }}
          className="fixed border-2 border-[#f47106] bg-[#f47106]/[0.05] shadow-[inset_0_0_0_1px_rgba(244,113,6,0.3)]"
        >
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-br-lg bg-[#f47106] text-white text-[10px] font-mono font-bold shadow-md max-w-full truncate">
            <span>Selected: {selectedBox.label}</span>
          </div>
        </div>
      )}

      {/* Drop target highlight box during Drag & Drop */}
      {dragState?.dropBox && (
        <div
          style={{
            top: Math.max(0, dragState.dropBox.top),
            left: Math.max(0, dragState.dropBox.left),
            width: dragState.dropBox.width,
            height: dragState.dropBox.height,
          }}
          className="fixed border-2 border-[#28A44A] bg-[#28A44A]/15 rounded-xl shadow-[0_0_0_3px_rgba(40,164,74,0.28)]"
        >
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-br-lg bg-[#28A44A] text-white text-[10px] font-mono font-bold shadow-md">
            <span>Drop here ({dragState.dropBox.label})</span>
          </div>
        </div>
      )}

      {/* Floating cursor pill while dragging */}
      {dragState && (
        <div
          style={{
            top: Math.max(8, dragState.clientY + 14),
            left: Math.max(8, dragState.clientX + 14),
          }}
          className="fixed inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/95 text-white text-[11px] font-mono font-bold shadow-2xl border border-[#0099ff]"
        >
          <Move className="w-3.5 h-3.5 text-[#f47106]" />
          <span>
            {dragState.targetLabel
              ? `Move "${dragState.label}" → "${dragState.targetLabel}"`
              : `Dragging "${dragState.label}" — drop onto another item`}
          </span>
        </div>
      )}
    </div>
  );
};
