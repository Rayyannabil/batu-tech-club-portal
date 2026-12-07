"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { t } from "@/lib/text";

/**
 * Accessible dialog built on the native <dialog> element
 * (it handles focus trapping and the Escape key for us).
 */
export default function Modal({ open, onClose, title, children, className = "" }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={`modal ${className}`}
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      aria-label={title}
    >
      {open && (
        <div className="modal-content">
          <button type="button" className="icon-btn modal-close" onClick={onClose} aria-label={t("common.close")}>
            <X size={20} />
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
