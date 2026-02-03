import { useState, useContext } from "react";
import "./Admin.css";
import { useNavigate } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";

function AddMovie() {
    const navigate = useNavigate();
    const { addMovie } = useContext(MovieContext);
    const [loading, setLoading] = useState(false);
    const [movie, setMovie] = useState({
        title: "",
        genre: "",
        rating: "",
        image: "",
        description: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setMovie({ ...movie, [name]: value });
    };

    const fetchFromTMDB = async () => {
        if (!movie.title) {
            alert("Please enter a movie title first.");
            return;
        }

        setLoading(true);
        const API_KEY = "3fd2be6f0c70a2a598f084ddfb75487c"; // Demo key. Ideally use env var.
        const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(movie.title)}`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            if (data.results && data.results.length > 0) {
                const bestMatch = data.results[0];
                setMovie({
                    ...movie,
                    title: bestMatch.title,
                    rating: bestMatch.vote_average,
                    image: bestMatch.poster_path ? `https://image.tmdb.org/t/p/w500${bestMatch.poster_path}` : "",
                    description: bestMatch.overview,
                    // Simple genre mapping could go here, for now keeping manual or simple match
                    genre: "Action/Drama" // Placeholder as genre mapping requires another API call or map
                });
                alert("Details found and autofilled!");
            } else {
                alert("No movies found with that title.");
            }
        } catch (error) {
            console.error("Error fetching from TMDB:", error);
            alert("Failed to fetch data.");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        addMovie(movie);
        alert("Movie added successfully!");
        navigate("/home");
    };

    return (
        <div className="admin-container">
            <div className="admin-header">
                <button onClick={() => navigate("/admin")} className="back-btn">← Back</button>
                <h1>Add New Movie</h1>
            </div>

            <form className="admin-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Movie Title</label>
                    <div style={{ display: "flex", gap: "10px" }}>
                        <input
                            type="text"
                            name="title"
                            value={movie.title}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Inception"
                        />
                        <button
                            type="button"
                            onClick={fetchFromTMDB}
                            disabled={loading}
                            style={{ background: "#E50914", width: "auto", whiteSpace: "nowrap" }}
                            className="submit-btn"
                        >
                            {loading ? "Searching..." : "Auto-fill"}
                        </button>
                    </div>
                </div>

                <div className="form-group">
                    <label>Genre</label>
                    <input
                        type="text"
                        name="genre"
                        value={movie.genre}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Sci-Fi"
                    />
                </div>

                <div className="form-group">
                    <label>Rating</label>
                    <input
                        type="number"
                        step="0.1"
                        name="rating"
                        value={movie.rating}
                        onChange={handleChange}
                        required
                        placeholder="e.g. 8.8"
                    />
                </div>

                <div className="form-group">
                    <label>Image URL</label>
                    <input
                        type="url"
                        name="image"
                        value={movie.image}
                        onChange={handleChange}
                        required
                        placeholder="e.g. https://..."
                    />
                </div>

                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={movie.description}
                        onChange={handleChange}
                        required
                        rows="4"
                        placeholder="Movie synopsis..."
                    ></textarea>
                </div>

                <button type="submit" className="submit-btn">Add Movie</button>
            </form>
        </div>
    );
}

export default AddMovie;
