import React from 'react';
import './DeleteModal.css';

const DeleteModal = ({ isOpen, onClose, onConfirm, shoeName }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Confirm Delete</h3>
        <p>Are you sure you want to delete <strong>{shoeName}</strong>?</p>
        <p className="modal-warning">This action cannot be undone.</p>
        <div className="modal-actions">
          <button onClick={onClose} className="modal-btn cancel-btn">
            Cancel
          </button>
          <button onClick={onConfirm} className="modal-btn confirm-btn">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
