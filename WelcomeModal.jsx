import { useEffect, useRef } from 'react';

function WelcomeModal({ title, children, buttonLabel, onClose }) {
  const buttonRef = useRef(null);

  useEffect(() => {
    buttonRef.current?.focus();
    function handleKey(event) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">&times;</button>
        <h2 id="modal-title">{title}</h2>
        {children}
        <button ref={buttonRef} className="btn btn-primary" onClick={onClose}>{buttonLabel}</button>
      </div>
    </div>
  );
}

export default WelcomeModal;
