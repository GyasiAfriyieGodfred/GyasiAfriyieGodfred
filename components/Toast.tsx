import React, { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (message) {
      setVisible(true);
      const timer = setTimeout(() => {
        handleClose();
      }, 4000); // Auto-dismiss after 4 seconds

      return () => clearTimeout(timer);
    } else {
      setVisible(false);
    }
  }, [message]);

  const handleClose = () => {
    setVisible(false);
    // Allow animation to finish before clearing the message
    setTimeout(onClose, 300); 
  };
  
  return (
    <div
      aria-live="assertive"
      className={`fixed inset-0 flex items-start justify-center px-4 py-6 pointer-events-none sm:p-6 z-[100]`}
    >
      <div
        className={`
          w-full max-w-sm bg-slate-800 text-white rounded-lg shadow-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden
          transition-all duration-300 ease-in-out
          ${visible ? 'transform opacity-100 translate-y-0' : 'transform opacity-0 -translate-y-12'}
        `}
      >
        <div className="p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
                <i className="fas fa-check-circle text-green-400"></i>
            </div>
            <div className="ml-3 w-0 flex-1 pt-0.5">
              <p className="text-sm font-medium">{message}</p>
            </div>
            <div className="ml-4 flex-shrink-0 flex">
              <button
                onClick={handleClose}
                className="inline-flex rounded-md text-slate-400 hover:text-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-800"
              >
                <span className="sr-only">Close</span>
                <i className="fas fa-times"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Toast;
