import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Home from "./components/Home";
import AdminHome from "./components/AdminHome";
import AddMovie from "./components/AddMovie";
import ManageShows from "./components/ManageShows";
import ViewBookings from "./components/ViewBookings";
import EditMovie from "./components/EditMovie";
import BookTicket from "./components/BookTicket";
import { MovieProvider } from "./context/MovieContext";
import { BookingProvider } from "./context/BookingContext";
import "./App.css";

function App() {
  return (
    <MovieProvider>
      <BookingProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/home" element={<Home />} />
            <Route path="/book/:id" element={<BookTicket />} />
            <Route path="/admin" element={<AdminHome />} />
            <Route path="/admin/add-movie" element={<AddMovie />} />
            <Route path="/admin/manage-shows" element={<ManageShows />} />
            <Route path="/admin/edit-movie/:id" element={<EditMovie />} />
            <Route path="/admin/bookings" element={<ViewBookings />} />
          </Routes>
        </BrowserRouter>
      </BookingProvider>
    </MovieProvider>
  );
}

export default App;
