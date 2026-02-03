import { createContext, useState, useEffect } from "react";
import { fetchMoviesByLanguage } from "../services/TMDBService";

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
    // Separate states for categories
    const [movies, setMovies] = useState([]); // This will hold all movies or default/featured
    const [englishMovies, setEnglishMovies] = useState([]);
    const [hindiMovies, setHindiMovies] = useState([]);
    const [teluguMovies, setTeluguMovies] = useState([]);

    // Initial Default Data (fallback) - Expanded to 50 movies
    const defaultMovies = [
        { id: 1, title: "Interstellar", rating: "8.6", genre: "Sci-Fi", image: "https://image.tmdb.org/t/p/w500/gEU2QniL6E8ahMcafCUYAznC647.jpg", description: "Explorers travel through a wormhole in space.", location: "Chennai, India", theater: "PVR Cinemas" },
        { id: 2, title: "Inception", rating: "8.8", genre: "Action", image: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg", description: "A thief steals corporate secrets using dream technology.", location: "Chennai, India", theater: "PVR Cinemas" },
        { id: 3, title: "Dune: Part Two", rating: "9.0", genre: "Adventure", image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg", description: "Paul Atreides unites with the Fremen.", location: "Chennai, India", theater: "PVR Cinemas" },
        { id: 4, title: "Avengers: Endgame", rating: "8.4", genre: "Action", image: "https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg", description: "The Avengers assemble to restore balance.", location: "Chennai, India", theater: "PVR Cinemas" },
        { id: 5, title: "The Dark Knight", rating: "9.0", genre: "Action", image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg", description: "Batman faces the Joker in Gotham.", location: "Mumbai, India", theater: "PVR Icon" },
        { id: 6, title: "Avatar", rating: "7.8", genre: "Sci-Fi", image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg", description: "A marine on an alien moon.", location: "Bangalore, India", theater: "IMAX" },
        { id: 7, title: "Titanic", rating: "7.9", genre: "Romance", image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg", description: "A romance on the ill-fated ship.", location: "Delhi, India", theater: "PVR Priya" },
        { id: 8, title: "Joker", rating: "8.2", genre: "Drama", image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg", description: "A comedian descends into madness.", location: "Pune, India", theater: "Cinepolis" },
        { id: 9, title: "Spider-Man: No Way Home", rating: "8.0", genre: "Action", image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg", description: "Peter Parker seeks help from Doctor Strange.", location: "Hyderabad, India", theater: "AMB Cinemas" },
        { id: 10, title: "The Matrix", rating: "8.7", genre: "Sci-Fi", image: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg", description: "A hacker discovers the reality is a simulation.", location: "Chennai, India", theater: "SPI Palazzo" },
        { id: 11, title: "Gladiator", rating: "8.5", genre: "Action", image: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg", description: "A betrayed general seeks revenge.", location: "Kolkata, India", theater: "INOX" },
        { id: 12, title: "Fight Club", rating: "8.4", genre: "Drama", image: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg", description: "An insomniac forms an underground fight club.", location: "Bangalore, India", theater: "PVR Koramangala" },
        { id: 13, title: "Pulp Fiction", rating: "8.9", genre: "Crime", image: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg", description: "The lives of two mob hitmen intertwine.", location: "Mumbai, India", theater: "Regal Cinema" },
        { id: 14, title: "Forrest Gump", rating: "8.8", genre: "Drama", image: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg", description: "The history of the US from Forrest's perspective.", location: "Delhi, India", theater: "Select Citywalk" },
        { id: 15, title: "The Lord of the Rings: The Return of the King", rating: "9.0", genre: "Fantasy", image: "https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOtrC.jpg", description: "Frodo and Sam reach Mordor.", location: "Chennai, India", theater: "Luxe Cinemas" },
        { id: 16, title: "Star Wars", rating: "8.6", genre: "Sci-Fi", image: "https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg", description: "Luke Skywalker joins forces to save the generic princess.", location: "Hyderabad, India", theater: "Prasads IMAX" },
        { id: 17, title: "The Shawshank Redemption", rating: "9.3", genre: "Drama", image: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg", description: "Two imprisoned men bond over a number of years.", location: "Bangalore, India", theater: "Vega City" },
        { id: 18, title: "The Godfather", rating: "9.2", genre: "Crime", image: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg", description: "The aging patriarch of an organized crime dynasty transfers control.", location: "Mumbai, India", theater: "Sterling Cineplex" },
        { id: 19, title: "Black Panther", rating: "7.3", genre: "Action", image: "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg", description: "T'Challa returns home to Wakanda.", location: "Pune, India", theater: "PVR Phoenix" },
        { id: 20, title: "Frozen II", rating: "7.2", genre: "Animation", image: "https://image.tmdb.org/t/p/w500/mINJaa34MtknCYl5A3MWv6uhF05.jpg", description: "Anna, Elsa, Kristoff, Olaf and Sven leave Arendelle.", location: "Chennai, India", theater: "AGS Cinemas" },
        { id: 21, title: "Top Gun: Maverick", rating: "8.3", genre: "Action", image: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg", description: "Maverick returns to train a group of Top Gun graduates.", location: "Delhi, India", theater: "DT Cinemas" },
        { id: 22, title: "Oppenheimer", rating: "8.1", genre: "Drama", image: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg", description: "The story of American scientist J. Robert Oppenheimer.", location: "Bangalore, India", theater: "PVR Gold" },
        { id: 23, title: "Barbie", rating: "7.2", genre: "Comedy", image: "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg", description: "Barbie suffers a crisis that leads her to question her world.", location: "Mumbai, India", theater: "PVR Icon" },
        { id: 24, title: "Coco", rating: "8.2", genre: "Animation", image: "https://image.tmdb.org/t/p/w500/gGeOxiIw36HGzc18JQl96q8eTx4.jpg", description: "Aspiring musician Miguel confronts his family's ban on music.", location: "Hyderabad, India", theater: "PVR Panjagutta" },
        { id: 25, title: "Inside Out", rating: "7.9", genre: "Animation", image: "https://image.tmdb.org/t/p/w500/lRHE0vzf3oYJrhbsHXjIkF4y556.jpg", description: "After young Riley is uprooted from her Midwest life and moved to San Francisco.", location: "Chennai, India", theater: "Escape Cinemas" },
        { id: 26, title: "Thor: Ragnarok", rating: "7.6", genre: "Action", image: "https://image.tmdb.org/t/p/w500/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg", description: "Thor is imprisoned on the other side of the universe.", location: "Kolkata, India", theater: "INOX Quest" },
        { id: 27, title: "Doctor Strange", rating: "7.4", genre: "Fantasy", image: "https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg", description: "Marvel's 'Doctor Strange' follows the story of the talented neurosurgeon Doctor Stephen Strange.", location: "Pune, India", theater: "Cinepolis" },
        { id: 28, title: "Guardians of the Galaxy", rating: "7.9", genre: "Sci-Fi", image: "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiV0SY.jpg", description: "Light years from Earth, 26 years after being abducted, Peter Quill finds himself the prime target of a manhunt.", location: "Delhi, India", theater: "PVR Directors Cut" },
        { id: 29, title: "Iron Man", rating: "7.6", genre: "Action", image: "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg", description: "After being held captive in an Afghan cave, billionaire engineer Tony Stark creates a unique weaponized suit of armor.", location: "Mumbai, India", theater: "Carnival Cinemas" },
        { id: 30, title: "The Lion King", rating: "8.5", genre: "Animation", image: "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsdP5.jpg", description: "Lion prince Simba and his father are targeted by his bitter uncle.", location: "Bangalore, India", theater: "PVR Arena" },
        { id: 31, title: "Moana", rating: "7.6", genre: "Animation", image: "https://image.tmdb.org/t/p/w500/4JeejGugONWUFkbnPwMdRFullSg.jpg", description: "In Ancient Polynesia, when a terrible curse incurred by the Demigod Maui reaches Moana's island.", location: "Hyderabad, India", theater: "PVR Next" },
        { id: 32, title: "Zootopia", rating: "7.7", genre: "Animation", image: "https://image.tmdb.org/t/p/w500/hlK0e0wAQ3V0J27TPVxPC7D7S9Q.jpg", description: "From the largest elephant to the smallest shrew, the city of Zootopia is a mammal metropolis.", location: "Chennai, India", theater: "PVR Grand" },
        { id: 33, title: "Up", rating: "7.9", genre: "Animation", image: "https://image.tmdb.org/t/p/w500/vpbaStTMt8qqXaEgnOR2EE4DNJk.jpg", description: "78-year-old Carl Fredricksen travels to Paradise Falls in his house equipped with balloons.", location: "Kolkata, India", theater: "INOX South City" },
        { id: 34, title: "Ratatouille", rating: "7.8", genre: "Animation", image: "https://image.tmdb.org/t/p/w500/npHNjldbeTHdKKw28bJKs7lzqzj.jpg", description: "Remy, a resident of Paris, appreciates good food and has quite a sophisticated palate.", location: "Delhi, India", theater: "PVR Plaza" },
        { id: 35, title: "Finding Nemo", rating: "7.8", genre: "Animation", image: "https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg", description: "After his son is captured in the Great Barrier Reef and taken to Sydney, a timid clownfish sets out on a journey.", location: "Mumbai, India", theater: "PVR Juhu" },
        { id: 36, title: "Toy Story", rating: "8.0", genre: "Animation", image: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg", description: "A cowboy doll is profoundly threatened and jealous when a new spaceman figure supplants him.", location: "Pune, India", theater: "PVR Kumar Pacific" },
        { id: 37, title: "WALL·E", rating: "8.0", genre: "Animation", image: "https://image.tmdb.org/t/p/w500/h1B7tW0t399VDjAcWJh8m87469b.jpg", description: "In the distant future, a small waste-collecting robot inadvertently embarks on a space journey.", location: "Bangalore, India", theater: "PVR Soul Spirit" },
        { id: 38, title: "Your Name.", rating: "8.5", genre: "Animation", image: "https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg", description: "Two strangers find themselves linked in a bizarre way.", location: "Chennai, India", theater: "Sathyam Cinemas" },
        { id: 39, title: "Spirited Away", rating: "8.5", genre: "Animation", image: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg", description: "A sullen ten-year-old girl wanders into a world ruled by gods, witches, and spirits.", location: "Hyderabad, India", theater: "PVR RK Cinema" },
        { id: 40, title: "Parasite", rating: "8.5", genre: "Thriller", image: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg", description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.", location: "Delhi, India", theater: "PVR Saket" },
        { id: 41, title: "Whiplash", rating: "8.4", genre: "Drama", image: "https://image.tmdb.org/t/p/w500/6uHEDEh90025Us6xc24MdyKvC0M.jpg", description: "A promising young drummer enrolls at a cut-throat music conservatory.", location: "Mumbai, India", theater: "Matterden" },
        { id: 42, title: "The Departed", rating: "8.2", genre: "Thriller", image: "https://image.tmdb.org/t/p/w500/nT97ifVT2J1yMQmeq20Qblg61T.jpg", description: "An undercover cop and a mole in the police attempt to identify each other.", location: "Kolkata, India", theater: "PVR Diamond" },
        { id: 43, title: "The Prestige", rating: "8.2", genre: "Thriller", image: "https://image.tmdb.org/t/p/w500/tRNlZbgNCNOpLpbPEz5L8G8oa0J.jpg", description: "Two stage magicians engage in competitive one-upmanship.", location: "Pune, India", theater: "Inox Bund Garden" },
        { id: 44, title: "Memento", rating: "8.4", genre: "Thriller", image: "https://image.tmdb.org/t/p/w500/yuNs09hvpHVU1cBTCAk9zxsL2oW.jpg", description: "A man creates a strange system to help him remember things.", location: "Bangalore, India", theater: "PVR Orion" },
        { id: 45, title: "Se7en", rating: "8.3", genre: "Thriller", image: "https://image.tmdb.org/t/p/w500/6yoghtyTpznpBik8EngEmJskVUO.jpg", description: "Two detectives, a rookie and a veteran, hunt a serial killer.", location: "Chennai, India", theater: "PVR Ampa" },
        { id: 46, title: "The Silence of the Lambs", rating: "8.6", genre: "Thriller", image: "https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg", description: "A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal.", location: "Delhi, India", theater: "PVR Promenade" },
        { id: 47, title: "Leon: The Professional", rating: "8.5", genre: "Action", image: "https://image.tmdb.org/t/p/w500/wHqGb8J6tXBVwjqwoKSm88UB5Nw.jpg", description: "Mathilda, a 12-year-old girl, is reluctantly taken in by Léon, a professional assassin.", location: "Mumbai, India", theater: "PVR Kurla" },
        { id: 48, title: "The Usual Suspects", rating: "8.2", genre: "Crime", image: "https://image.tmdb.org/t/p/w500/bUP53Xz4Q8z4B5OqO1f6eY1X9.jpg", description: "A sole survivor tells of the twisty events leading up to a horrific gun battle.", location: "Hyderabad, India", theater: "PVR Inorbit" },
        { id: 49, title: "Saving Private Ryan", rating: "8.6", genre: "War", image: "https://image.tmdb.org/t/p/w500/p4aa7zIN746aCXp6s5Y1Zxp.jpg", description: "Following the Normandy Landings, a group of U.S. soldiers go behind enemy lines to retrieve a paratrooper.", location: "Bangalore, India", theater: "PVR Phoenix Marketcity" },
        { id: 50, title: "Schindler's List", rating: "8.6", genre: "Drama", image: "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg", description: "In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce.", location: "Pune, India", theater: "Inox Amanora" }
    ];

    useEffect(() => {
        const loadMovies = async () => {
            const en = await fetchMoviesByLanguage("en");
            const hi = await fetchMoviesByLanguage("hi");
            const te = await fetchMoviesByLanguage("te");

            if (en.length > 0) setEnglishMovies(en);
            if (hi.length > 0) setHindiMovies(hi);
            if (te.length > 0) setTeluguMovies(te);

            // If API returns data, use English movies as the main list (or mix)
            // leveraging the first English movie for the Hero section
            if (en.length > 0) {
                setMovies(en);
            } else {
                // Use local storage or defaults if API fails
                try {
                    const savedMovies = localStorage.getItem("movies");
                    const parsedMovies = savedMovies ? JSON.parse(savedMovies) : defaultMovies;
                    // Ensure migration fields exist
                    const migrated = parsedMovies.map(movie => ({
                        ...movie,
                        location: movie.location || "Chennai, India",
                        theater: movie.theater || "PVR Cinemas"
                    }));
                    setMovies(migrated);
                } catch (error) {
                    setMovies(defaultMovies);
                }
            }
        };

        loadMovies();
    }, []);

    const addMovie = (newMovie) => {
        setMovies([...movies, { ...newMovie, id: Date.now() }]);
    };

    const deleteMovie = (id) => {
        setMovies(movies.filter((movie) => movie.id !== id));
    };

    const updateMovie = (updatedMovie) => {
        setMovies(movies.map((movie) => (movie.id === updatedMovie.id ? updatedMovie : movie)));
    };

    return (
        <MovieContext.Provider value={{ movies, englishMovies, hindiMovies, teluguMovies, addMovie, deleteMovie, updateMovie }}>
            {children}
        </MovieContext.Provider>
    );
};
