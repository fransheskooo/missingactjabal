import MovieCard from "../components/MovieCard";
import "../css/Home.css";
import { useEffect, useState } from "react";
import { searchMovies, getPopularMovies } from "../services/api";

function Home() {
    const [searchQuery, setSearchQuery] = useState(""); 
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies.results || []);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        
        loadPopularMovies();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return
        if(loading) return;

        setLoading(true);
        try {
            const searchResults = await searchMovies(searchQuery)
            setMovies(searchResults);
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
           
    };
    return (  
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input 
                type="text" 
                placeholder="Search movies..." 
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                />  
            </form>
            
            {loading && <div className="loading">Loading movies...</div>}
            {error && <div className="error">Error: {error}</div>}
            
            <div className="movies-grid">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
}
export default Home;