import React, { useState, useEffect } from 'react';
import { productAPI, areaAPI, bookingAPI } from '../api';
import '../styles/Booking.css';

export default function Booking() {
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    deliveryArea: '',
    products: [{ productId: '', quantity: 1 }],
    notes: '',
  });

  const [products, setProducts] = useState([]);
  const [areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    Promise.all([
      productAPI.getAll(),
      areaAPI.getActive(),
    ])
      .then(([prodRes, areaRes]) => {
        setProducts(prodRes.data.data);
        setAreas(areaRes.data.data);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleProductChange = (index, field, value) => {
    const newProducts = [...formData.products];
    newProducts[index][field] = value;
    setFormData(prev => ({
      ...prev,
      products: newProducts
    }));
  };

  const addProductField = () => {
    setFormData(prev => ({
      ...prev,
      products: [...prev.products, { productId: '', quantity: 1 }]
    }));
  };

  const removeProductField = (index) => {
    setFormData(prev => ({
      ...prev,
      products: prev.products.filter((_, i) => i !== index)
    }));
  };

  const calculateTotal = () => {
    let total = 0;
    formData.products.forEach(item => {
      if (item.productId) {
        const product = products.find(p => p._id === item.productId);
        if (product) {
          total += product.price * item.quantity;
        }
      }
    });
    return total;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setMessage('');

    try {
      const bookingData = {
        ...formData,
        products: formData.products
          .filter(p => p.productId)
          .map(p => {
            const product = products.find(prod => prod._id === p.productId);
            return {
              productId: p.productId,
              quantity: parseInt(p.quantity),
              price: product.price
            };
          }),
        totalPrice: calculateTotal()
      };

      await bookingAPI.create(bookingData);
      setMessage('Booking confirmed! We will contact you soon.');
      
      // Reset form
      setFormData({
        customerName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        deliveryArea: '',
        products: [{ productId: '', quantity: 1 }],
        notes: '',
      });
    } catch (error) {
      setMessage('Error creating booking. Please try again.');
      console.error(error);
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="booking-page">
      <div className="booking-header">
        <h1>Book Cement Order</h1>
        <p>Fill in your details to place an order</p>
      </div>

      <div className="booking-container">
        <form className="booking-form" onSubmit={handleSubmit}>
          {message && (
            <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}

          {/* Customer Information */}
          <fieldset>
            <legend>Customer Information</legend>
            
            <div className="form-group">
              <label htmlFor="customerName">Full Name *</label>
              <input
                type="text"
                id="customerName"
                name="customerName"
                value={formData.customerName}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="address">Delivery Address *</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="deliveryArea">Delivery Area *</label>
                <select
                  id="deliveryArea"
                  name="deliveryArea"
                  value={formData.deliveryArea}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Area</option>
                  {areas.map(area => (
                    <option key={area._id} value={area._id}>
                      {area.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </fieldset>

          {/* Products Selection */}
          <fieldset>
            <legend>Products Selection</legend>
            
            {formData.products.map((product, index) => (
              <div key={index} className="product-selection">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor={`product-${index}`}>Product *</label>
                    <select
                      id={`product-${index}`}
                      value={product.productId}
                      onChange={(e) => handleProductChange(index, 'productId', e.target.value)}
                      required
                    >
                      <option value="">Select Product</option>
                      {products.map(prod => (
                        <option key={prod._id} value={prod._id}>
                          {prod.name} - Rs. {prod.price}/{prod.unit}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor={`quantity-${index}`}>Quantity *</label>
                    <input
                      type="number"
                      id={`quantity-${index}`}
                      min="1"
                      value={product.quantity}
                      onChange={(e) => handleProductChange(index, 'quantity', e.target.value)}
                      required
                    />
                  </div>

                  {formData.products.length > 1 && (
                    <button
                      type="button"
                      className="btn-remove"
                      onClick={() => removeProductField(index)}
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}

            <button
              type="button"
              className="btn-add-product"
              onClick={addProductField}
            >
              + Add Another Product
            </button>
          </fieldset>

          {/* Additional Information */}
          <fieldset>
            <legend>Additional Information</legend>
            
            <div className="form-group">
              <label htmlFor="notes">Special Notes</label>
              <textarea
                id="notes"
                name="notes"
                rows="4"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Any special instructions or requirements..."
              />
            </div>
          </fieldset>

          {/* Order Summary */}
          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="summary-items">
              {formData.products
                .filter(p => p.productId)
                .map((item, index) => {
                  const product = products.find(p => p._id === item.productId);
                  return product ? (
                    <div key={index} className="summary-item">
                      <span>{product.name} × {item.quantity}</span>
                      <span>Rs. {product.price * item.quantity}</span>
                    </div>
                  ) : null;
                })}
            </div>
            <div className="summary-total">
              <strong>Total: Rs. {calculateTotal()}</strong>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-submit"
            disabled={submitLoading}
          >
            {submitLoading ? 'Processing...' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  );
}
