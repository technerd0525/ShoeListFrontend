import React, { useState } from 'react';
import axios from 'axios';
import { getToken } from '../utils/auth';
import { toast } from 'react-toastify';
import './AddShoeForm.css';

const AddShoeForm = ({ apiBaseUrl, onShoeAdded }) => {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Shoe name is required';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Shoe name must be at least 2 characters';
    }

    if (!brand.trim()) {
      newErrors.brand = 'Brand is required';
    } else if (brand.trim().length < 2) {
      newErrors.brand = 'Brand must be at least 2 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const token = getToken();
      await axios.post(
        `${apiBaseUrl}/shoes`,
        { name: name.trim(), brand: brand.trim() },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      setName('');
      setBrand('');
      setErrors({});
      toast.success('Shoe added successfully!');

      // Notify parent component to refresh the list
      if (onShoeAdded) {
        onShoeAdded();
      }
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to add shoe. Please try again.';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleNameChange = (e) => {
    setName(e.target.value);
    if (errors.name) {
      setErrors({ ...errors, name: '' });
    }
  };

  const handleBrandChange = (e) => {
    setBrand(e.target.value);
    if (errors.brand) {
      setErrors({ ...errors, brand: '' });
    }
  };

  return (
    <div className="add-shoe-form-container">
      <h2>Add New Shoe</h2>
      <form onSubmit={handleSubmit} className="add-shoe-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Shoe Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={handleNameChange}
              className={errors.name ? 'input-error' : ''}
              placeholder="e.g., Air Jordan 1"
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="brand">Brand</label>
            <input
              type="text"
              id="brand"
              value={brand}
              onChange={handleBrandChange}
              className={errors.brand ? 'input-error' : ''}
              placeholder="e.g., Nike"
            />
            {errors.brand && <span className="error-text">{errors.brand}</span>}
          </div>
        </div>
        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Adding...' : 'Add Shoe'}
        </button>
      </form>
    </div>
  );
};

export default AddShoeForm;
