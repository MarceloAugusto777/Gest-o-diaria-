import React, { useEffect } from 'react';

interface ToastProps {
  message: string;
  onUndo?: () => void;
  onClose: () => void;
  undoText?: string;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({ message, onUndo, onClose, undoText = "Undo", duration = 5000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => {
      clearTimeout(timer);
    };
  }, [onClose, duration]);

  const handleUndoClick = () => {
    if (onUndo) {
        onUndo();
    }
    onClose();
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 bg-primary text-white py-3 px-6 rounded-lg shadow-2xl flex items-center justify-between animate-slide-in">
       <style>{`
          @keyframes slide-in {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
          .animate-slide-in { animation: slide-in 0.5s forwards; }
        `}</style>
      <span>{message}</span>
      {onUndo && (
        <button 
            onClick={handleUndoClick} 
            className="ml-4 font-bold uppercase text-accent hover:text-blue-300 transition-colors"
        >
            {undoText}
        </button>
      )}
    </div>
  );
};