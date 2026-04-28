import { useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || '';

export default function Register() {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    fullName: '',
    shirtWanted: false,
    shirtSize: 'M',
    mattressNeeded: false,
    termsAccepted: false,
  });
  const [showTerms, setShowTerms] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setStatus('');

    if (!formData.email || !formData.phone || !formData.fullName) {
      setError('Please complete all required fields.');
      return;
    }

    if (formData.shirtWanted && !formData.shirtSize) {
      setError('Please choose a shirt size if you want a shirt.');
      return;
    }

    if (!formData.termsAccepted) {
      setError('You must accept the terms to continue.');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/api/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || 'Registration failed. Please try again.');
        return;
      }

      setStatus(`Registration received! Your registration ID is ${result.registrationId}.`);
      setFormData({
        email: '',
        phone: '',
        fullName: '',
        shirtWanted: false,
        shirtSize: 'M',
        mattressNeeded: false,
        termsAccepted: false,
      });
    } catch (submitError) {
      setError('Unable to reach the server. Please try again later.');
      console.error(submitError);
    }
  };

  return (
    <>
      <section className="section">
        <h2>Registration</h2>
        <p>Fill in the registration form and submit. After the form is saved, the server will keep your information and allow you to proceed to payment.</p>
      </section>

      <section className="section">
        <form onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Phone number
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="050-1234567"
              required
            />
          </label>

          <label>
            Full name
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              required
            />
          </label>

          <label className="form-checkbox-group">
            <span>Do you want a shirt?</span>
            <input
              type="checkbox"
              name="shirtWanted"
              checked={formData.shirtWanted}
              onChange={handleChange}
            />
          </label>

          {formData.shirtWanted && (
            <label>
              Shirt size
              <select name="shirtSize" value={formData.shirtSize} onChange={handleChange}>
                <option value="XS">XS</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
                <option value="XXL">XXL</option>
              </select>
            </label>
          )}

          <label className="form-checkbox-group">
            <span>Do you need a sleeping mattress? (additional cost)</span>
            <input
              type="checkbox"
              name="mattressNeeded"
              checked={formData.mattressNeeded}
              onChange={handleChange}
            />
          </label>

          <label className="form-checkbox-group">
            <span>I have read and accept the registration terms</span>
            <div className="terms-row">
              <button type="button" className="secondary button" onClick={() => setShowTerms(true)}>
                Read terms
              </button>
              <input
                type="checkbox"
                name="termsAccepted"
                checked={formData.termsAccepted}
                onChange={handleChange}
              />
            </div>
          </label>

          <button type="submit" className="primary button">
            Submit Registration
          </button>

          {status && <p className="status">{status}</p>}
          {error && <p className="help-text" style={{ color: '#b05f07' }}>{error}</p>}
        </form>
      </section>

      {showTerms && (
        <div className="modal-overlay" onClick={() => setShowTerms(false)}>
          <div className="modal-content" onClick={(event) => event.stopPropagation()}>
            <h3>Registration Terms</h3>
            <p>
              By submitting this form, you agree that your registration details are stored securely and used for event
              registration and payment tracking. The final step of payment is handled by a third-party payment provider.
            </p>
            <p>
              Please make sure the email and phone number are correct. After payment confirmation, you will receive a
              registration confirmation from us.
            </p>
            <button type="button" className="primary button" onClick={() => setShowTerms(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
