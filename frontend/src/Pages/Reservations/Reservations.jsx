import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { FaTrash, FaEdit } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import EditReservation from "../../components/EditReservation";
import "./Reservations.css";

const Reservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingReservation, setEditingReservation] = useState(null);
  const navigate = useNavigate();

  const fetchReservations = async () => {
    try {
      const response = await axios.get("http://localhost:4000/api/v1/reservation/all");
      if (response.data.success) {
        setReservations(response.data.reservations);
        setError(null);
      } else {
        setError("Failed to fetch reservations");
      }
    } catch (error) {
      console.error("Error fetching reservations:", error);
      setError("Failed to fetch reservations");
      toast.error("Failed to fetch reservations");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:4000/api/v1/reservation/${id}`);
      if (response.data.success) {
        toast.success("Reservation deleted successfully");
        fetchReservations(); // Refresh the list
      }
    } catch (error) {
      console.error("Error deleting reservation:", error);
      toast.error("Failed to delete reservation");
    }
  };

  const handleEdit = (reservation) => {
    setEditingReservation(reservation);
  };

  const handleCloseEdit = () => {
    setEditingReservation(null);
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  if (loading) {
    return <div className="loading">Loading reservations...</div>;
  }

  if (error) {
    return (
      <div className="error-message">
        <p>{error}</p>
        <button onClick={fetchReservations} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="reservations-container">
      <div className="reservations-header">
        <button className="back-button" onClick={() => navigate('/')}>
          <IoArrowBack /> Back to Home
        </button>
        <h1>Current Reservations</h1>
      </div>
      {reservations.length === 0 ? (
        <div className="no-reservations">
          <p>No reservations found</p>
          <p className="sub-text">Make a reservation to see it here!</p>
          <a href="/" className="back-link">Go to Reservation Form</a>
        </div>
      ) : (
        <div className="reservations-grid">
          {reservations.map((reservation) => (
            <div key={reservation._id} className="reservation-card">
              <div className="reservation-header">
                <h3>{reservation.firstName} {reservation.lastName}</h3>
                <div className="reservation-actions">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(reservation)}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(reservation._id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
              <div className="reservation-details">
                <p><strong>Table:</strong> {reservation.tableNumber || 'Not specified'}</p>
                <p><strong>Date:</strong> {new Date(reservation.date).toLocaleDateString()}</p>
                <p><strong>Time:</strong> {reservation.time}</p>
                <p><strong>Email:</strong> {reservation.email}</p>
                <p><strong>Phone:</strong> {reservation.phone}</p>
              </div>
            </div>
          ))}
        </div>
      )}
      {editingReservation && (
        <EditReservation
          reservation={editingReservation}
          onClose={handleCloseEdit}
          onUpdate={fetchReservations}
        />
      )}
    </div>
  );
};

export default Reservations; 