import { useState, useContext, useEffect } from "react";
import "./Admin.css";
import { useNavigate, useParams } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";

function EditMovie() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { movies, updateMovie } = useContext(MovieContext);
    const [loading, setLoading] = useState(false);
    const [movie, setMovie] = useState({
        title: "",
        genre: "",
        rating: "",
        image: "",
        description: "",
    });

    useEffect(() => {
        const movieToEdit = movies.find((m) => m.id === parseInt(id));
        if (movieToEdit) {
            setMovie(movieToEdit);
        } else {
            alert("Movie not found!");
            navigate("/admin/manage-shows");
        }
    }, [id, movies, navigate]);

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
        const API_KEY = "3fd2be6f0c70a2a598f084ddfb75487c";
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
                });
                alert("Details updated from TMDB!");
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
        updateMovie(movie);
        alert("Movie updated successfully!");
        navigate("/admin/manage-shows");
    };

    return (
        <div className="admin-container">
            <div className="admin-header">
                <button onClick={() => navigate("/admin/manage-shows")} className="back-btn">← Back</button>
                <h1>Edit Movie</h1>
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
                    ></textarea>
                </div>

                <button type="submit" className="submit-btn">Update Movie</button>
            </form>
        </div>
    );
}

export default EditMovie;
