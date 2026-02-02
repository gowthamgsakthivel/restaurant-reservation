import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";

const EditReservation = ({ reservation, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    firstName: reservation.firstName,
    lastName: reservation.lastName,
    email: reservation.email,
    date: "",
    time: reservation.time,
    phone: reservation.phone,
    tableNumber: reservation.tableNumber,
  });
  const [loading, setLoading] = useState(false);

  // Format the date when component mounts
  useEffect(() => {
    // Convert the date string to YYYY-MM-DD format
    const formattedDate = new Date(reservation.date).toISOString().split('T')[0];
    setFormData(prev => ({
      ...prev,
      date: formattedDate
    }));
  }, [reservation.date]);

  const validateForm = () => {
    if (formData.firstName.length < 3 || formData.firstName.length > 30) {
      toast.error("First name must be between 3 and 30 characters");
      return false;
    }
    if (formData.lastName.length < 3 || formData.lastName.length > 30) {
      toast.error("Last name must be between 3 and 30 characters");
      return false;
    }
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      toast.error("Please enter a valid email address");
      return false;
    }
    if (!formData.phone.match(/^\d{11}$/)) {
      toast.error("Phone number must be exactly 11 digits");
      return false;
    }
    if (!formData.date) {
      toast.error("Please select a date");
      return false;
    }
    if (!formData.time) {
      toast.error("Please select a time");
      return false;
    }
    if (!formData.tableNumber || formData.tableNumber < 1 || formData.tableNumber > 10) {
      toast.error("Please select a valid table number (1-10)");
      return false;
    }
    return true;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const { data } = await axios.put(
        `http://localhost:4000/api/v1/reservation/${reservation._id}`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
          mode: 'cors'
        }
      );
      toast.success(data.message);
      onUpdate();
      onClose();
    } catch (error) {
      console.error("Edit error:", error.response?.data || error);
      toast.error(error.response?.data?.message || "Something went wrong while updating the reservation");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-reservation-modal">
      <div className="edit-reservation-content">
        <h2>Edit Reservation</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              required
              minLength={3}
              maxLength={30}
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required
              minLength={3}
              maxLength={30}
            />
          </div>
          <div>
            <input
              type="date"
              name="date"
              placeholder="Date"
              value={formData.date}
              onChange={handleChange}
              required
            />
            <input
              type="time"
              name="time"
              placeholder="Time"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="email_tag"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone (11 digits)"
              value={formData.phone}
              onChange={handleChange}
              required
              pattern="[0-9]{11}"
              maxLength={11}
            />
          </div>
          <div>
            <select
              name="tableNumber"
              value={formData.tableNumber}
              onChange={handleChange}
              required
              className="table-select"
            >
              <option value="">Select Table Number</option>
              {[...Array(10)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  Table {i + 1}
                </option>
              ))}
            </select>
          </div>
          <div className="button-group">
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? "Updating..." : "Update Reservation"}
              {!loading && (
                <span>
                  <HiOutlineArrowNarrowRight />
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditReservation; 