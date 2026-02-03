import { useState, useContext, useEffect } from "react";
import "./Admin.css"; // Reusing basic layout styles, can create BookTicket.css later
import { useParams, useNavigate } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";
import { BookingContext } from "../context/BookingContext";

function BookTicket() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { movies } = useContext(MovieContext);
    const { addBooking } = useContext(BookingContext);

    const [movie, setMovie] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [date, setDate] = useState("");
    const [userName, setUserName] = useState("");
    const [selectedTime, setSelectedTime] = useState("");

    // Search and Theater State
    const [searchQuery, setSearchQuery] = useState("");
    const [availableTheaters, setAvailableTheaters] = useState([]);
    const [selectedTheater, setSelectedTheater] = useState(null);
    const [showBooking, setShowBooking] = useState(false);

    // Mock Data for Theaters
    const THEATERS_BY_LOCATION = {
        "chennai": ["PVR Cinemas, VR Mall", "AGS Cinemas, T.Nagar", "SPI Palazzo, Forum Mall", "Luxe Cinemas, Phoenix Marketcity"],
        "bangalore": ["PVR Koramangala", "IMAX, Vega City", "Cinepolis, ETA Mall"],
        "mumbai": ["PVR Icon, Infiniti", "Sterling Cineplex", "Regal Cinema"],
        "delhi": ["PVR Priya", "Select Citywalk", "DT Cinemas"],
        "hyderabad": ["AMB Cinemas", "Prasads IMAX", "PVR Panjagutta"]
    };

    const TICKET_PRICE = 150;
    const SEAT_ROWS = 5;
    const SEAT_COLS = 8;
    const seats = [];
    const timeSlots = ["10:00 AM", "01:00 PM", "04:00 PM", "07:00 PM", "10:00 PM"];

    for (let r = 0; r < SEAT_ROWS; r++) {
        const rowChar = String.fromCharCode(65 + r);
        for (let c = 1; c <= SEAT_COLS; c++) {
            seats.push(`${rowChar}${c}`);
        }
    }

    useEffect(() => {
        const foundMovie = movies.find(m => m.id === parseInt(id));
        if (foundMovie) {
            setMovie(foundMovie);
        } else {
            alert("Movie not found (or data cleared). Returning to Home.");
            navigate("/home");
        }
    }, [id, movies, navigate]);

    const handleSearch = (e) => {
        e.preventDefault();
        const city = searchQuery.trim();
        if (!city) {
            alert("Please enter a location.");
            return;
        }

        const cityKey = city.toLowerCase();

        if (THEATERS_BY_LOCATION[cityKey]) {
            setAvailableTheaters(THEATERS_BY_LOCATION[cityKey]);
        } else {
            // Dynamic generation for any other location
            setAvailableTheaters([
                `PVR Cinemas, ${city}`,
                `INOX, ${city}`,
                `Cinepolis, ${city} Mall`,
                `Carnival Cinemas, ${city}`
            ]);
        }
        setSelectedTheater(null);
        setShowBooking(false);
    };

    const selectTheater = (theater) => {
        setSelectedTheater(theater);
        setShowBooking(true);
        // Reset booking state when theater changes
        setSelectedSeats([]);
        setSelectedTime("");
    };

    const toggleSeat = (seat) => {
        if (selectedSeats.includes(seat)) {
            setSelectedSeats(selectedSeats.filter(s => s !== seat));
        } else {
            setSelectedSeats([...selectedSeats, seat]);
        }
    };

    const handleBooking = (e) => {
        e.preventDefault();
        if (selectedSeats.length === 0) {
            alert("Please select at least one seat.");
            return;
        }
        if (!selectedTime) {
            alert("Please select a showtime.");
            return;
        }

        const booking = {
            movie: movie.title,
            user: userName || "Guest",
            date: date,
            time: selectedTime,
            seats: selectedSeats.join(", "),
            theater: selectedTheater, // Include selected theater
            location: searchQuery,    // Include searched location
            total: `₹${selectedSeats.length * TICKET_PRICE}`
        };

        addBooking(booking);
        alert(`Tickets Booked Successfully for ${movie.title} at ${selectedTheater}!`);
        navigate("/home");
    };

    if (!movie) return <div className="admin-container">Loading...</div>;

    return (
        <div className="admin-container">
            <button onClick={() => navigate("/home")} className="back-btn" style={{ top: '20px', left: '20px' }}>← Back</button>
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
                <h1 style={{ margin: '0' }}>Book Tickets: {movie.title}</h1>
                <p style={{ color: '#ccc', fontSize: '0.9rem', marginTop: '5px' }}>
                    {movie.genre} | Rating: {movie.rating}
                </p>
            </div>

            {/* Location Search Section */}
            {!showBooking && (
                <div style={{ maxWidth: '600px', margin: '40px auto', width: '100%' }}>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '30px', borderRadius: '12px' }}>
                        <h3 style={{ marginBottom: '20px', textAlign: 'center' }}>Find Theaters</h3>
                        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px' }}>
                            <input
                                type="text"
                                placeholder="Enter Location (e.g., Chennai)"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                style={{ flex: 1, padding: '12px', borderRadius: '6px', border: '1px solid #444', background: '#222', color: 'white' }}
                            />
                            <button type="submit" style={{ padding: '12px 24px', background: '#E50914', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                                Search
                            </button>
                        </form>

                        {/* Available Theaters List */}
                        {availableTheaters.length > 0 && (
                            <div style={{ marginTop: '30px' }}>
                                <h4 style={{ marginBottom: '15px', color: '#ccc' }}>Available Theaters in {searchQuery}:</h4>
                                <div style={{ display: 'grid', gap: '15px' }}>
                                    {availableTheaters.map((theater, index) => (
                                        <div
                                            key={index}
                                            onClick={() => selectTheater(theater)}
                                            style={{
                                                padding: '15px',
                                                background: '#333',
                                                borderRadius: '8px',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                transition: 'background 0.2s',
                                                borderLeft: '4px solid #E50914'
                                            }}
                                            onMouseOver={(e) => e.currentTarget.style.background = '#444'}
                                            onMouseOut={(e) => e.currentTarget.style.background = '#333'}
                                        >
                                            <span style={{ fontWeight: 'bold' }}>{theater}</span>
                                            <span style={{ fontSize: '0.8rem', color: '#aaa' }}>Select &gt;</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Booking Section (Seat Map) */}
            {showBooking && (
                <div style={{ marginTop: '20px', animation: 'fadeIn 0.5s' }}>
                    <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                        <span style={{ background: '#333', padding: '5px 15px', borderRadius: '20px', fontSize: '0.9rem', color: '#E50914' }}>
                            Please Select Your Seats for:  {selectedTheater}, {searchQuery}
                        </span>
                        <button onClick={() => setShowBooking(false)} style={{ marginLeft: '15px', background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', textDecoration: 'underline' }}>
                            Change Theater
                        </button>
                    </div>

                    <div className="booking-layout" style={{ display: 'flex', gap: '40px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        {/* Seat Map - Same as before */}
                        <div className="seat-map" style={{ background: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '12px' }}>
                            <h3 style={{ marginBottom: '20px', textAlign: 'center' }}>Select Seats</h3>
                            <div className="screen" style={{ width: '100%', height: '5px', background: 'white', marginBottom: '30px', boxShadow: '0 0 10px white' }}></div>
                            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${SEAT_COLS}, 1fr)`, gap: '10px' }}>
                                {seats.map(seat => (
                                    <div
                                        key={seat}
                                        onClick={() => toggleSeat(seat)}
                                        style={{
                                            width: '30px',
                                            height: '30px',
                                            background: selectedSeats.includes(seat) ? '#E50914' : '#444',
                                            borderRadius: '4px',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '10px'
                                        }}
                                    >
                                        {seat}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Booking Form - Same as before */}
                        <form className="admin-form" style={{ margin: '0', width: '300px' }} onSubmit={handleBooking}>
                            <div className="form-group">
                                <label>Name</label>
                                <input type="text" value={userName} onChange={e => setUserName(e.target.value)} required placeholder="Your Name" />
                            </div>
                            <div className="form-group">
                                <label>Date</label>
                                <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
                            </div>
                            <div className="form-group">
                                <label>Time</label>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                                    {timeSlots.map(time => (
                                        <button
                                            key={time}
                                            type="button"
                                            onClick={() => setSelectedTime(time)}
                                            style={{
                                                padding: '5px 10px',
                                                background: selectedTime === time ? '#E50914' : '#333',
                                                color: 'white',
                                                border: '1px solid #555',
                                                borderRadius: '4px',
                                                cursor: 'pointer',
                                                fontSize: '0.8rem'
                                            }}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="booking-summary" style={{ marginTop: '20px', padding: '15px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                                <p>Theater: {selectedTheater}</p>
                                <p>Seats: {selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}</p>
                                <p>Time: {selectedTime || "Not selected"}</p>
                                <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#E50914' }}>Total: ₹{selectedSeats.length * TICKET_PRICE}</p>
                            </div>
                            <button type="submit" className="submit-btn" style={{ marginTop: '20px' }}>Confirm Booking</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default BookTicket;
