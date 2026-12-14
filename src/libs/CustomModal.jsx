const CustomModal = ({
  isOpen,
  onClose,
  title,
  children,
  onConfirm,
  confirmText = "Confirm",
  cancelText = "Cancel",
  loading = false,
  width = "w-96",
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-3 sm:p-4">
      <div
        className={`bg-white p-4 sm:p-6 rounded-xl sm:rounded-lg shadow-lg ${width} max-w-[calc(100vw-1.5rem)] max-h-[90vh] overflow-y-auto`}
      >
        {/* TITLE */}
        {title && (
          <h2 className="text-base sm:text-lg font-semibold text-[#286a94] border-b border-gray-200 pb-2 mb-4 sm:mb-5 break-words">
            {title}
          </h2>
        )}

        {/* BODY */}
        <div className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-5">
          {children}
        </div>

        {/* ACTIONS */}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 sm:gap-3">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2 cursor-pointer rounded bg-gray-200 text-gray-600 hover:bg-gray-300 transition-colors"
          >
            {cancelText}
          </button>

          {onConfirm && (
            <button
              onClick={onConfirm}
              disabled={loading}
              className="w-full sm:w-auto px-4 py-2 cursor-pointer rounded bg-[#286a94] text-white hover:bg-[#1f5278] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Processing..." : confirmText}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomModal;