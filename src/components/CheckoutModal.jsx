import { useState, useEffect, useRef } from 'react';
import { X, CreditCard, Lock, CheckCircle, ArrowRight, Smartphone, Globe } from 'lucide-react';
import './CheckoutModal.css';

const CheckoutModal = ({ total, onClose, onCheckoutSuccess }) => {
  const modalRef = useRef();
  
  // Payment Method Selection
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' | 'upi' | 'netbanking'

  // Checkout states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    upiId: '',
    bank: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [txnId, setTxnId] = useState('');

  // Close modal when clicking outside content
  const handleOverlayClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Form input formatting handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === 'cardNumber') {
      // Remove all non-digits and limit to 16 digits
      const digits = value.replace(/\D/g, '').slice(0, 16);
      // Add space every 4 digits
      formattedValue = digits.match(/.{1,4}/g)?.join(' ') || '';
    } else if (name === 'cardExpiry') {
      // Allow only digits and limit to 4
      const digits = value.replace(/\D/g, '').slice(0, 4);
      if (digits.length > 2) {
        formattedValue = `${digits.slice(0, 2)}/${digits.slice(2)}`;
      } else {
        formattedValue = digits;
      }
    } else if (name === 'cardCvv') {
      // Limit to 3 digits
      formattedValue = value.replace(/\D/g, '').slice(0, 3);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: formattedValue,
    }));
    
    // Clear error for field
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  // Basic validation
  const validateForm = () => {
    const newErrors = {};

    // Common shipping validations
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.address.trim()) newErrors.address = 'Shipping address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.zip.trim()) newErrors.zip = 'ZIP code is required';
    
    // Method-specific validations
    if (paymentMethod === 'card') {
      const rawCard = formData.cardNumber.replace(/\s/g, '');
      if (rawCard.length !== 16) {
        newErrors.cardNumber = 'Provide a valid 16-digit card number';
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.cardExpiry)) {
        newErrors.cardExpiry = 'Expiry date must be MM/YY';
      }
      if (formData.cardCvv.length !== 3) {
        newErrors.cardCvv = 'CVV must be 3 digits';
      }
    } else if (paymentMethod === 'upi') {
      if (!formData.upiId.trim()) {
        newErrors.upiId = 'UPI ID is required';
      } else if (!/^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/.test(formData.upiId.trim())) {
        newErrors.upiId = 'Enter a valid UPI ID (e.g. user@bank)';
      }
    } else if (paymentMethod === 'netbanking') {
      if (!formData.bank) {
        newErrors.bank = 'Please select a bank';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate secure network transaction delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTxnId(`TXN-${Math.floor(10000000 + Math.random() * 90000000)}`);
      // Trigger order clean up in main App
      onCheckoutSuccess();
    }, 2000);
  };

  return (
    <div className="checkout-overlay animate-fade-in" onClick={handleOverlayClick}>
      <div className="checkout-container animate-slide-up" ref={modalRef}>
        <button className="checkout-close" onClick={onClose} aria-label="Close checkout">
          <X size={20} />
        </button>

        {!isSuccess ? (
          <>
            <div className="checkout-header">
              <h2>Secure Checkout</h2>
              <p>Complete your premium order details below.</p>
            </div>

            <form onSubmit={handleSubmit} className="checkout-form">
              <div className="checkout-layout">
                {/* Billing details */}
                <div className="checkout-section">
                  <h3 className="section-title">Shipping & Contact</h3>
                  
                  <div className="input-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className={errors.name ? 'input-error' : ''}
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                  </div>

                  <div className="input-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className={errors.email ? 'input-error' : ''}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>

                  <div className="input-group">
                    <label htmlFor="address">Address</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="123 Luxury Ave"
                      className={errors.address ? 'input-error' : ''}
                    />
                    {errors.address && <span className="error-text">{errors.address}</span>}
                  </div>

                  <div className="input-row">
                    <div className="input-group">
                      <label htmlFor="city">City</label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Mumbai"
                        className={errors.city ? 'input-error' : ''}
                      />
                      {errors.city && <span className="error-text">{errors.city}</span>}
                    </div>

                    <div className="input-group">
                      <label htmlFor="zip">ZIP Code</label>
                      <input
                        type="text"
                        id="zip"
                        name="zip"
                        value={formData.zip}
                        onChange={handleInputChange}
                        placeholder="400001"
                        className={errors.zip ? 'input-error' : ''}
                      />
                      {errors.zip && <span className="error-text">{errors.zip}</span>}
                    </div>
                  </div>
                </div>

                {/* Payment details */}
                <div className="checkout-section">
                  <h3 className="section-title">Payment Information</h3>

                  {/* Payment Method Selector Tabs */}
                  <div className="payment-tabs">
                    <button
                      type="button"
                      className={`payment-tab ${paymentMethod === 'card' ? 'active' : ''}`}
                      onClick={() => {
                        setPaymentMethod('card');
                        setErrors({});
                      }}
                    >
                      <CreditCard size={14} />
                      <span>Card</span>
                    </button>
                    
                    <button
                      type="button"
                      className={`payment-tab ${paymentMethod === 'upi' ? 'active' : ''}`}
                      onClick={() => {
                        setPaymentMethod('upi');
                        setErrors({});
                      }}
                    >
                      <Smartphone size={14} />
                      <span>UPI</span>
                    </button>
                    
                    <button
                      type="button"
                      className={`payment-tab ${paymentMethod === 'netbanking' ? 'active' : ''}`}
                      onClick={() => {
                        setPaymentMethod('netbanking');
                        setErrors({});
                      }}
                    >
                      <Globe size={14} />
                      <span>Netbanking</span>
                    </button>
                  </div>

                  {/* Tab Content: Card Details */}
                  {paymentMethod === 'card' && (
                    <div className="payment-fields-wrapper animate-fade-in">
                      <div className="input-group card-input-wrapper">
                        <label htmlFor="cardNumber">Card Number</label>
                        <div className="card-input-container">
                          <CreditCard className="card-field-icon" size={18} />
                          <input
                            type="text"
                            id="cardNumber"
                            name="cardNumber"
                            value={formData.cardNumber}
                            onChange={handleInputChange}
                            placeholder="4111 2222 3333 4444"
                            className={errors.cardNumber ? 'input-error' : ''}
                          />
                        </div>
                        {errors.cardNumber && <span className="error-text">{errors.cardNumber}</span>}
                      </div>

                      <div className="input-row" style={{ marginTop: '1.25rem' }}>
                        <div className="input-group">
                          <label htmlFor="cardExpiry">Expiry Date</label>
                          <input
                            type="text"
                            id="cardExpiry"
                            name="cardExpiry"
                            value={formData.cardExpiry}
                            onChange={handleInputChange}
                            placeholder="MM/YY"
                            className={errors.cardExpiry ? 'input-error' : ''}
                          />
                          {errors.cardExpiry && <span className="error-text">{errors.cardExpiry}</span>}
                        </div>

                        <div className="input-group">
                          <label htmlFor="cardCvv">CVV</label>
                          <input
                            type="password"
                            id="cardCvv"
                            name="cardCvv"
                            value={formData.cardCvv}
                            onChange={handleInputChange}
                            placeholder="123"
                            className={errors.cardCvv ? 'input-error' : ''}
                          />
                          {errors.cardCvv && <span className="error-text">{errors.cardCvv}</span>}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Tab Content: UPI Details */}
                  {paymentMethod === 'upi' && (
                    <div className="payment-fields-wrapper animate-fade-in">
                      <div className="input-group">
                        <label htmlFor="upiId">UPI ID (VPA)</label>
                        <input
                          type="text"
                          id="upiId"
                          name="upiId"
                          value={formData.upiId}
                          onChange={handleInputChange}
                          placeholder="john@okhdfcbank"
                          className={errors.upiId ? 'input-error' : ''}
                        />
                        {errors.upiId && <span className="error-text">{errors.upiId}</span>}
                      </div>
                      <p className="payment-instructions">
                        Enter your Virtual Private Address (VPA). A simulated checkout request will be sent to your UPI app.
                      </p>
                    </div>
                  )}

                  {/* Tab Content: Netbanking Details */}
                  {paymentMethod === 'netbanking' && (
                    <div className="payment-fields-wrapper animate-fade-in">
                      <div className="input-group">
                        <label htmlFor="bank">Select Bank</label>
                        <select
                          id="bank"
                          name="bank"
                          value={formData.bank}
                          onChange={handleInputChange}
                          className={`bank-select-dropdown ${errors.bank ? 'input-error' : ''}`}
                        >
                          <option value="">-- Choose your Bank --</option>
                          <option value="HDFC Bank">HDFC Bank</option>
                          <option value="State Bank of India (SBI)">State Bank of India (SBI)</option>
                          <option value="ICICI Bank">ICICI Bank</option>
                          <option value="Axis Bank">Axis Bank</option>
                          <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                          <option value="Punjab National Bank">Punjab National Bank (PNB)</option>
                        </select>
                        {errors.bank && <span className="error-text">{errors.bank}</span>}
                      </div>
                      <p className="payment-instructions">
                        Choose your bank. You will be redirected to a secure payment gateway page simulator to complete authorization.
                      </p>
                    </div>
                  )}

                  <div className="secure-badge">
                    <Lock size={14} />
                    <span>256-bit SSL Secure Encrypted Payment</span>
                  </div>

                  {/* Summary Box */}
                  <div className="order-summary-box">
                    <div className="summary-row">
                      <span>Shipping</span>
                      <span className="free-text">FREE</span>
                    </div>
                    <div className="summary-row grand-total">
                      <span>Total Amount</span>
                      <span>₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                  </div>

                  <button type="submit" className="checkout-btn" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <div className="btn-spinner"></div>
                    ) : (
                      <>
                        Pay ₹{total.toLocaleString('en-IN', { minimumFractionDigits: 0 })}
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </>
        ) : (
          <div className="checkout-success-view">
            <div className="success-icon-wrapper">
              <CheckCircle size={64} className="success-icon" />
            </div>
            <h2>Order Placed Successfully!</h2>
            <p>Thank you for shopping at BharatBazaar. Your premium order is being processed.</p>
            
            <div className="receipt-box">
              <div className="receipt-row">
                <span>Transaction ID</span>
                <span className="highlight-text">{txnId}</span>
              </div>
              <div className="receipt-row">
                <span>Payment Method</span>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                  {paymentMethod === 'card' && `Card (Ending in ${formData.cardNumber.replace(/\s/g, '').slice(-4)})`}
                  {paymentMethod === 'upi' && `UPI (${formData.upiId})`}
                  {paymentMethod === 'netbanking' && `Netbanking (${formData.bank})`}
                </span>
              </div>
              <div className="receipt-row">
                <span>Total Amount Paid</span>
                <span>₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="receipt-row">
                <span>Status</span>
                <span className="badge-success">Cleared</span>
              </div>
            </div>

            <button className="continue-shopping-btn" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutModal;
