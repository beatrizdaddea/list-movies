import { FaTimes, FaExclamationTriangle } from "react-icons/fa";

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  movieTitle?: string;
  isDarkMode: boolean;
}

export default function DeleteConfirmationModal({ isOpen, onClose, onConfirm, movieTitle, isDarkMode }: DeleteConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div
        className={`relative w-full max-w-md rounded-lg shadow-2xl ${
          isDarkMode ? "bg-gray-800" : "bg-white"
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between p-6 border-b ${
            isDarkMode ? "border-gray-700" : "border-gray-200"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-red-100 dark:bg-red-900/30">
              <FaExclamationTriangle className="text-red-600 dark:text-red-500 text-xl" />
            </div>
            <h2 className={`text-xl font-bold ${isDarkMode ? "text-white" : "text-gray-800"}`}>
              Confirmar Exclusão
            </h2>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-full transition ${
              isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
            }`}
          >
            <FaTimes className={isDarkMode ? "text-gray-300" : "text-gray-600"} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className={`text-lg mb-2 ${isDarkMode ? "text-white" : "text-gray-800"}`}>
            Tem certeza que deseja deletar este filme?
          </p>
          <p className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
            <span className="font-semibold">"{movieTitle}"</span>
          </p>
          <p className={`mt-4 text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
            Esta ação não pode ser desfeita.
          </p>
        </div>

        {/* Buttons */}
        <div
          className={`flex items-center justify-end gap-3 p-6 border-t ${
            isDarkMode ? "border-gray-700" : "border-gray-200"
          }`}
        >
          <button
            onClick={onClose}
            className={`px-6 py-2 rounded-lg font-medium transition ${
              isDarkMode
                ? "bg-gray-700 text-white hover:bg-gray-600"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition"
          >
            Deletar Filme
          </button>
        </div>
      </div>
    </div>
  );
}
