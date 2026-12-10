import React, { useEffect, useId, useRef } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { useSiteConfig } from '../cms/SiteConfigContext';
import { useResolvedMediaUrl } from '../cms/mediaStore';

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BROCHURE_DOWNLOAD_NAME = '3Axial-Corporate-Brochure.pdf';

/** Native top-layer PDF modal showing the 32-page corporate brochure with download and full-tab controls. */
export const BrochureModal: React.FC<BrochureModalProps> = ({ isOpen, onClose }) => {
  const { config } = useSiteConfig();
  const BROCHURE_PDF_URL = useResolvedMediaUrl(config.contact.brochureUrl || '/brochure.pdf');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      if (isOpen) {
        onClose();
      }
    };

    dialog.addEventListener('close', handleClose);

    let cleanupFallback: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupFallback?.();
    };
  }, [isOpen, onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="brochure-dialog w-[min(96vw,1240px)] h-[min(92dvh,880px)] max-w-none max-h-none p-0 rounded-3xl border border-[#929da7]/45 bg-[#fdfdfe] text-slate-900 shadow-[0_30px_80px_-15px_rgba(11,22,38,0.45)] overflow-hidden"
    >
      <div className="logo-stripe h-1 w-full shrink-0" />

      <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-slate-50/90 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#0099ff]/10 border border-[#0099ff]/25 flex items-center justify-center text-[#0099ff] shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="eyebrow block text-[10px] leading-tight">Corporate Capabilities Deck</span>
            <h1 id={titleId} className="font-display font-semibold text-sm sm:text-base text-slate-900 truncate">
              3 Axial Corporate Brochure &amp; Portfolio (32 Pages)
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href={BROCHURE_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost px-3.5 py-2 text-xs font-bold border border-[#929da7]/40 bg-white"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#0099ff]" />
            <span className="hidden sm:inline">Open Tab</span>
          </a>

          <a
            href={BROCHURE_PDF_URL}
            download={BROCHURE_DOWNLOAD_NAME}
            className="btn btn-primary px-4 py-2 text-xs font-bold"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>

          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close brochure viewer"
            className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-950 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="relative flex-1 min-h-0 bg-slate-900/5">
        {isOpen && (
          <object
            data={`${BROCHURE_PDF_URL}#view=FitH`}
            type="application/pdf"
            aria-label="3 Axial Corporate Brochure PDF Viewer"
            className="w-full h-full block"
          >
            <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center gap-4 bg-slate-50">
              <div className="w-12 h-12 rounded-2xl bg-[#0099ff]/10 border border-[#0099ff]/25 flex items-center justify-center text-[#0099ff]">
                <FileText className="w-6 h-6" />
              </div>
              <div className="space-y-1.5 max-w-md">
                <p className="font-display font-semibold text-base text-slate-900">
                  3 Axial Corporate Brochure (PDF)
                </p>
                <p className="text-sm text-slate-600">
                  Inline PDF preview is not supported in this browser view. Open or download the 32-page brochure below.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={BROCHURE_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary px-5 py-2.5 text-xs font-bold"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Brochure PDF</span>
                </a>
                <a
                  href={BROCHURE_PDF_URL}
                  download={BROCHURE_DOWNLOAD_NAME}
                  className="btn btn-primary px-5 py-2.5 text-xs font-bold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </object>
        )}
      </div>
    </dialog>
  );
};
