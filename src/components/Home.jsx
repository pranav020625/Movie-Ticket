import "./Home.css";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";

function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const { movies, englishMovies, hindiMovies, teluguMovies } = useContext(MovieContext);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="home-container">
      <nav className="navbar">
        <h1 className="logo">
          <h1> Cine <span>Hive</span></h1>
        </h1>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className="logout-btn">Sign Out</button>
      </nav>

      {movies.length > 0 && !searchQuery && (
        <header
          className="hero"
          style={{
            backgroundImage: `linear-gradient(to right, #000 30%, transparent 80%), url(${movies[0].image})`,
          }}
        >
          <div className="hero-content">
            <h1>{movies[0].title}</h1>
            <p>{movies[0].description}</p>
            <div style={{ display: 'flex', gap: '15px' }}>
              <button className="book-btn" onClick={() => navigate(`/book/${movies[0].id}`)}>
                Book Ticket
              </button>
            </div>
          </div>
        </header>
      )}

      <div style={{ padding: '0 40px 40px 40px' }}>
        {searchQuery ? (
          <section className="trending-section">
            <h2>Search Results</h2>
            <div className="movie-grid">
              {filteredMovies.length > 0 ? filteredMovies.map(movie => (
                <div
                  key={movie.id}
                  className="movie-card"
                  style={{ backgroundImage: `url(${movie.image})` }}
                  onClick={() => navigate(`/book/${movie.id}`)}
                  title="Click to Book"
                >
                  <div className="movie-info">
                    <h3>{movie.title}</h3>
                    <span className="genre">{movie.genre}</span>
                    <span className="rating">⭐ {movie.rating}</span>
                    <button className="book-btn-small" style={{ marginTop: '10px', width: '100%', padding: '5px', borderRadius: '4px', border: 'none', background: '#E50914', color: 'white', cursor: 'pointer' }}>Book Now</button>
                  </div>
                </div>
              )) : <p>No movies found matching "{searchQuery}"</p>}
            </div>
          </section>
        ) : (
          <>
            <MovieRow title="English Movies 🎬" moviesList={englishMovies.length > 0 ? englishMovies : movies} />
            <MovieRow title="Telugu Hits 📽️" moviesList={teluguMovies} />
            <MovieRow title="Hindi Blockbusters 🎞️" moviesList={hindiMovies} />
          </>
        )}
      </div>
    </div>
  );
}

const MovieRow = ({ title, moviesList }) => {
  const navigate = useNavigate();
  if (!moviesList || moviesList.length === 0) return null;

  return (
    <section className="trending-section" style={{ marginBottom: '40px' }}>
      <h2 style={{ borderLeft: '4px solid #E50914', paddingLeft: '15px' }}>{title}</h2>
      <div className="movie-grid" style={{
        display: 'flex',
        overflowX: 'auto',
        gap: '20px',
        paddingBottom: '20px',
        scrollbarWidth: 'none' /* Firefox */
      }}>
        {moviesList.map((movie) => (
          <div
            key={movie.id}
            className="movie-card"
            style={{
              minWidth: '200px',
              backgroundImage: `url(${movie.image})`,
              flexShrink: 0
            }}
            onClick={() => navigate(`/book/${movie.id}`)}
            title="Click to Book"
          >
            <div className="movie-info">
              <h3>{movie.title}</h3>
              <span className="genre">{movie.genre || "N/A"}</span>
              <span className="rating">⭐ {movie.rating}</span>
              <button className="book-btn-small" style={{ marginTop: '10px', width: '100%', padding: '5px', borderRadius: '4px', border: 'none', background: '#E50914', color: 'white', cursor: 'pointer' }}>Book Now</button>
            </div>
          </div>
        ))}
      </div>
      <style>{`
                .movie-grid::-webkit-scrollbar {
                    display: none; /* Hide scrollbar for Chrome/Safari/Opera */
                }
            `}</style>
    </section>
  );
};

export default Home;
