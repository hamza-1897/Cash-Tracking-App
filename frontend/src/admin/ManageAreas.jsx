import React, { useState, useEffect } from 'react';
import { areaAPI } from '../api';
import '../styles/ManageAreas.css';

export default function ManageAreas() {
  const [areas, setAreas] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    deliveryFee: '',
    isActive: true,
  });

  useEffect(() => {
    fetchAreas();
  }, []);

  const fetchAreas = async () => {
    try {
      const res = await areaAPI.getAll();
      setAreas(res.data.data);
    } catch (error) {
      console.error('Error fetching areas:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...formData,
        deliveryFee: parseFloat(formData.deliveryFee),
      };

      if (editingId) {
        await areaAPI.update(editingId, submitData);
      } else {
        await areaAPI.create(submitData);
      }

      setFormData({
        name: '',
        description: '',
        deliveryFee: '',
        isActive: true,
      });
      setShowForm(false);
      setEditingId(null);
      fetchAreas();
    } catch (error) {
      console.error('Error saving area:', error);
    }
  };

  const handleEdit = (area) => {
    setFormData({
      name: area.name,
      description: area.description,
      deliveryFee: area.deliveryFee,
      isActive: area.isActive,
    });
    setEditingId(area._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this area?')) {
      try {
        await areaAPI.delete(id);
        fetchAreas();
      } catch (error) {
        console.error('Error deleting area:', error);
      }
    }
  };

  return (
    <div className="manage-areas">
      <div className="manage-header">
        <h1>Manage Delivery Areas</h1>
        <button
          className="btn btn-primary"
          onClick={() => {
            setShowForm(!showForm);
            setEditingId(null);
            setFormData({
              name: '',
              description: '',
              deliveryFee: '',
              isActive: true,
            });
          }}
        >
          {showForm ? 'Cancel' : '+ Add Area'}
        </button>
      </div>

      {showForm && (
        <form className="area-form" onSubmit={handleSubmit}>
          <fieldset>
            <legend>{editingId ? 'Edit Area' : 'Add New Area'}</legend>

            <div className="form-group">
              <label htmlFor="name">Area Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                rows="3"
                value={formData.description}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="deliveryFee">Delivery Fee (Rs.) *</label>
                <input
                  type="number"
                  id="deliveryFee"
                  name="deliveryFee"
                  value={formData.deliveryFee}
                  onChange={handleInputChange}
                  step="0.01"
                  required
                />
              </div>

              <div className="form-group checkbox">
                <label htmlFor="isActive">
                  <input
                    type="checkbox"
                    id="isActive"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleInputChange}
                  />
                  Active
                </label>
              </div>
            </div>

            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update Area' : 'Add Area'}
            </button>
          </fieldset>
        </form>
      )}

      <div className="areas-table-container">
        {loading ? (
          <p>Loading areas...</p>
        ) : areas.length > 0 ? (
          <table className="areas-table">
            <thead>
              <tr>
                <th>Area Name</th>
                <th>Description</th>
                <th>Delivery Fee (Rs.)</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {areas.map(area => (
                <tr key={area._id}>
                  <td>{area.name}</td>
                  <td>{area.description}</td>
                  <td>{area.deliveryFee}</td>
                  <td>
                    <span className={`status ${area.isActive ? 'active' : 'inactive'}`}>
                      {area.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="actions">
                    <button
                      className="btn-edit"
                      onClick={() => handleEdit(area)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(area._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No areas found</p>
        )}
      </div>
    </div>
  );
}
