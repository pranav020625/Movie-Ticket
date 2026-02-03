import "./Admin.css";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { BookingContext } from "../context/BookingContext";

function ViewBookings() {
    const navigate = useNavigate();
    const { bookings } = useContext(BookingContext);

    return (
        <div className="admin-container">
            <div className="admin-header">
                <button onClick={() => navigate("/admin")} className="back-btn">← Back</button>
                <h1>View Bookings</h1>
            </div>

            <div className="bookings-table-container">
                <table className="bookings-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>User</th>
                            <th>Movie</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Seats</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map((booking) => (
                            <tr key={booking.id}>
                                <td>{booking.id}</td>
                                <td>{booking.user}</td>
                                <td>{booking.movie}</td>
                                <td>{booking.date}</td>
                                <td>{booking.time}</td>
                                <td>{booking.seats}</td>
                                <td>{booking.total}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ViewBookings;
