# Restaurant Reservation System

A full-stack web application for managing restaurant reservations with a modern, user-friendly interface.

## 📋 Features

- **User-friendly Interface**: Modern and responsive design for seamless user experience
- **Reservation Management**: Create, view, edit, and manage restaurant reservations
- **Real-time Validation**: Input validation for email, phone numbers, and dates
- **Interactive Menu**: Browse restaurant menu and offerings
- **About Section**: Learn about the restaurant, team, and qualities
- **Success Confirmation**: Reservation confirmation pages

## 🛠️ Tech Stack

### Frontend
- **React** - UI library for building interactive interfaces
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API requests
- **React Hot Toast** - Toast notifications
- **React Icons** - Icon library
- **React Scroll** - Smooth scrolling functionality

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-Origin Resource Sharing
- **Validator** - String validation and sanitization
- **Cookie Parser** - Parse HTTP cookies
- **dotenv** - Environment variable management

## 📁 Project Structure

```
restaurant-reservation/
├── backend/
│   ├── app.js                    # Express app configuration
│   ├── server.js                 # Server entry point
│   ├── config.env                # Environment variables
│   ├── controller/
│   │   └── reservation.js        # Reservation business logic
│   ├── database/
│   │   └── dbConnection.js       # MongoDB connection
│   ├── middlewares/
│   │   └── error.js              # Error handling middleware
│   ├── models/
│   │   └── reservation.js        # Reservation schema
│   └── routes/
│       └── reservationRoute.js   # API routes
└── frontend/
    ├── src/
    │   ├── App.jsx               # Main app component
    │   ├── main.jsx              # App entry point
    │   ├── components/           # Reusable components
    │   │   ├── Navbar.jsx
    │   │   ├── HeroSection.jsx
    │   │   ├── About.jsx
    │   │   ├── Menu.jsx
    │   │   ├── Team.jsx
    │   │   ├── Qualities.jsx
    │   │   ├── Reservation.jsx
    │   │   ├── EditReservation.jsx
    │   │   ├── Footer.jsx
    │   │   └── WhoAreWe.jsx
    │   └── Pages/                # Page components
    │       ├── Home/
    │       ├── Reservations/
    │       ├── Success/
    │       └── NotFound/
    └── index.html
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB installation)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd restaurant-reservation
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   ```

### Environment Configuration

Create a `config.env` file in the `backend` directory with the following variables:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=4000
FRONTEND_URL=http://localhost:5173
```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm start
   # or for development with auto-reload
   npm run dev
   ```
   The backend server will run on `http://localhost:4000`

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

3. **Access the Application**
   
   Open your browser and navigate to `http://localhost:5173`

## 📝 API Endpoints

### Reservations

- `GET /api/v1/reservations` - Get all reservations
- `POST /api/v1/reservation/send` - Create a new reservation
- `GET /api/v1/reservation/:id` - Get a specific reservation
- `PUT /api/v1/reservation/:id` - Update a reservation
- `DELETE /api/v1/reservation/:id` - Delete a reservation

## 🏗️ Building for Production

### Frontend
```bash
cd frontend
npm run build
```

The build files will be generated in the `frontend/dist` directory.

### Backend

The backend can be deployed to platforms like:
- Vercel (configuration included in `vercel.json`)
- Heroku
- DigitalOcean
- AWS

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👥 Authors

- **Gowtham** - Initial work

## 🙏 Acknowledgments

- React team for the amazing library
- Express.js for the robust backend framework
- MongoDB for the flexible database solution
