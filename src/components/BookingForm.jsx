import { useState } from 'react';
import { FaCalendarCheck, FaCheckCircle } from 'react-icons/fa';

function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    area: '',
    service: '',
    date: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData({
      name: '',
      phone: '',
      area: '',
      service: '',
      date: '',
      message: '',
    });
  };

  return (
    <section className="booking-section" id="booking">
      <div className="container booking-grid">
        <div className="booking-content">
          <span className="section-tag">Book Service</span>
          <h2>Request a technician in minutes.</h2>
          <p>
            Fill in your details and our support team will contact you to confirm service availability,
            pricing, and schedule.
          </p>

          <div className="booking-note">
            <FaCalendarCheck />
            <div>
              <h4>Service Hours</h4>
              <p>Saturday to Thursday, 9:00 AM - 9:00 PM. Emergency support available on request.</p>
            </div>
          </div>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          {submitted && (
            <div className="success-message">
              <FaCheckCircle /> Booking request received. Our team will contact you soon.
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="01XXXXXXXXX"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="area">Area</label>
              <input
                id="area"
                name="area"
                type="text"
                placeholder="Mirpur, Uttara, Dhanmondi..."
                value={formData.area}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="service">Service Type</label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Select service</option>
                <option value="Plumbing">Plumbing</option>
                <option value="Electrical">Electrical</option>
                <option value="AC Servicing">AC Servicing</option>
                <option value="Cleaning">Cleaning</option>
                <option value="Painting">Painting</option>
                <option value="Appliance Repair">Appliance Repair</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="date">Preferred Date</label>
            <input
              id="date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Problem Details</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Write your problem shortly..."
              value={formData.message}
              onChange={handleChange}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary form-btn">Submit Booking</button>
        </form>
      </div>
    </section>
  );
}

export default BookingForm;
