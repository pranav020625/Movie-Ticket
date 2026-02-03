import "./Admin.css";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { MovieContext } from "../context/MovieContext";

function ManageShows() {
    const navigate = useNavigate();
    const { movies, deleteMovie } = useContext(MovieContext);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this show?")) {
            deleteMovie(id);
        }
    };

    return (
        <div className="admin-container">
            <div className="admin-header">
                <button onClick={() => navigate("/admin")} className="back-btn">← Back</button>
                <h1>Manage Shows</h1>
            </div>

            <div className="shows-list">
                {movies.map((movie) => (
                    <div key={movie.id} className="show-item">
                        <div className="show-info">
                            <h3>{movie.title}</h3>
                            <p>{movie.genre}</p>
                        </div>
                        <div className="show-actions">
                            <button className="edit-btn" onClick={() => navigate(`/admin/edit-movie/${movie.id}`)}>Edit</button>
                            <button className="delete-btn" onClick={() => handleDelete(movie.id)}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ManageShows;
