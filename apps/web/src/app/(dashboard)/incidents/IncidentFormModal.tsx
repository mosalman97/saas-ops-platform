'use client';

import { useEffect, useRef } from 'react';
import IncidentsForm from './IncidentsForm';

export default function IncidentFormModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    else if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg rounded-xl border border-zinc-200 bg-white p-6 shadow-xl backdrop:bg-black/40 dark:border-zinc-700 dark:bg-zinc-900"
    >
      <h2 className="mb-4 text-lg font-semibold dark:text-zinc-100">
        New Incident
      </h2>
      {open && <IncidentsForm onSuccess={onClose} onCancel={onClose} />}
    </dialog>
  );
}
