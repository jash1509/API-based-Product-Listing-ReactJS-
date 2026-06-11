import { X, CheckCircle, AlertCircle, Info, XCircle } from 'lucide-react';
import './ToastContainer.css';

const ToastContainer = ({ toasts, removeToast }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="toast-icon success" size={18} />;
      case 'warning':
        return <AlertCircle className="toast-icon warning" size={18} />;
      case 'danger':
        return <XCircle className="toast-icon danger" size={18} />;
      default:
        return <Info className="toast-icon info" size={18} />;
    }
  };

  return (
    <div className="toast-container-overlay">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-card animate-slide-in-right ${toast.type || 'info'}`}>
          <div className="toast-content">
            {getIcon(toast.type)}
            <span className="toast-message">{toast.message}</span>
          </div>
          <button className="toast-close-btn" onClick={() => removeToast(toast.id)}>
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
