import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { getToken } from '../utils/auth';
import { toast } from 'react-toastify';
import DeleteModal from './DeleteModal';
import './ShoeList.css';

const ShoeList = ({ apiBaseUrl }) => {
  const [shoes, setShoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, shoe: null });
  const hasShownError = useRef(false);

  const fetchShoes = async () => {
    try {
      setLoading(true);
      const token = getToken();
      const response = await axios.get(`${apiBaseUrl}/shoes`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setShoes(response.data);
      hasShownError.current = false;
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to fetch shoes. Please try again.';
      // Only show toast once to prevent duplicates
      if (!hasShownError.current) {
        toast.error(errorMessage);
        hasShownError.current = true;
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShoes();
  }, []);

  const handleDeleteClick = (shoe) => {
    setDeleteModal({ isOpen: true, shoe });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.shoe) return;

    try {
      const token = getToken();
      await axios.delete(`${apiBaseUrl}/shoes/${deleteModal.shoe.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      toast.success(`${deleteModal.shoe.name} deleted successfully!`);
      setDeleteModal({ isOpen: false, shoe: null });
      fetchShoes();
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to delete shoe. Please try again.';
      toast.error(errorMessage);
      setDeleteModal({ isOpen: false, shoe: null });
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModal({ isOpen: false, shoe: null });
  };

  // Listen for custom event to refresh list when a new shoe is added
  useEffect(() => {
    const handleShoeAdded = () => {
      fetchShoes();
    };

    window.addEventListener('shoeAdded', handleShoeAdded);
    return () => {
      window.removeEventListener('shoeAdded', handleShoeAdded);
    };
  }, []);

  if (loading) {
    return <div className="loading">Loading shoes...</div>;
  }

  return (
    <>
      <div className="shoe-list-container">
        <h2>Shoes List</h2>
        {shoes.length === 0 ? (
          <div className="empty-state">No shoes found. Add your first shoe!</div>
        ) : (
          <div className="shoes-grid">
            {shoes.map((shoe) => (
              <div key={shoe.id} className="shoe-card">
                <div className="shoe-info">
                  <h3 className="shoe-name">{shoe.name}</h3>
                  <p className="shoe-brand">{shoe.brand}</p>
                </div>
                <button
                  onClick={() => handleDeleteClick(shoe)}
                  className="delete-btn"
                  aria-label={`Delete ${shoe.name}`}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      <DeleteModal
        isOpen={deleteModal.isOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        shoeName={deleteModal.shoe?.name || ''}
      />
    </>
  );
};

export default ShoeList;
