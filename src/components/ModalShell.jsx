function ModalShell({ isOpen, onClose, title, children, footer }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 py-6 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl rounded-[28px] border border-zinc-200 bg-white p-6 shadow-panel dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mb-6">
          <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {title}
          </h3>
        </div>

        <div>{children}</div>

        <div className="mt-6 flex flex-col-reverse gap-3 border-t border-zinc-200 pt-5 dark:border-zinc-800 sm:flex-row sm:justify-end">
          {footer}
        </div>
      </div>
    </div>
  );
}

export default ModalShell;
