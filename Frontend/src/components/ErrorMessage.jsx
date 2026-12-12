
import "../styles/Common.css";

const ErrorMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="error-message" role="alert">
      <span>{message}</span>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close error message"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
