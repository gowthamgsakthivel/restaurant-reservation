import ErrorHandler from "../middlewares/error.js";
import { Reservation } from "../models/reservation.js";


const send_reservation = async (req, res, next) => {
  const { firstName, lastName, email, date, time, phone, tableNumber } = req.body;
  if (!firstName || !lastName || !email || !date || !time || !phone || !tableNumber) {
    return next(new ErrorHandler("Please Fill Full Reservation Form!", 400));
  }

  try {
    // Check if the table is already reserved for the given date and time
    const existingReservation = await Reservation.findOne({
      date,
      time,
      tableNumber,
    });

    if (existingReservation) {
      return next(new ErrorHandler("This table is already reserved for the selected date and time!", 400));
    }

    await Reservation.create({ firstName, lastName, email, date, time, phone, tableNumber });
    res.status(201).json({
      success: true,
      message: "Reservation Sent Successfully!",
    });
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return next(new ErrorHandler(validationErrors.join(', '), 400));
    }

    // Handle other errors
    return next(error);
  }
};

const getReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      reservations,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    
    if (!reservation) {
      return next(new ErrorHandler("Reservation not found", 404));
    }

    await reservation.deleteOne();
    
    res.status(200).json({
      success: true,
      message: "Reservation deleted successfully",
    });
  } catch (error) {
    return next(error);
  }
};

const updateReservation = async (req, res, next) => {
  try {
    const { firstName, lastName, email, date, time, phone, tableNumber } = req.body;
    const reservation = await Reservation.findById(req.params.id);
    
    if (!reservation) {
      return next(new ErrorHandler("Reservation not found", 404));
    }

    // Check if the table is already reserved for the given date and time by another reservation
    const existingReservation = await Reservation.findOne({
      date,
      time,
      tableNumber,
      _id: { $ne: req.params.id } // Exclude current reservation
    });

    if (existingReservation) {
      return next(new ErrorHandler("This table is already reserved for the selected date and time!", 400));
    }

    // Update the reservation
    reservation.firstName = firstName;
    reservation.lastName = lastName;
    reservation.email = email;
    reservation.date = date;
    reservation.time = time;
    reservation.phone = phone;
    reservation.tableNumber = tableNumber;

    await reservation.save();
    
    res.status(200).json({
      success: true,
      message: "Reservation updated successfully",
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return next(new ErrorHandler(validationErrors.join(', '), 400));
    }
    return next(error);
  }
};

export { getReservations, deleteReservation, updateReservation };
export default send_reservation;

