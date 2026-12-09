
import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import Footer from "./components/footer";
import ShowPage from "./components/ShowPage";

function Home({
  shows,
  loading,
  error,
  watchlist,
  toggleWatchlist,
}) {
  const [selectedGenre, setSelectedGenre] = useState("All");

  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const genres = [
    "All",
    "Drama",
    "Comedy",
    "Action",
    "Science-Fiction",
    "Horror",
    "Fantasy",
    "Romance",
    "Thriller",
    "Adventure",
    "Anime",
  ];

  async function handleSearch(event) {
    event.preventDefault();

    const query = searchTerm.trim();

    if (!query) {
      setSearchResults([]);
      setHasSearched(false);
      setSearchError("");
      return;
    }

    try {
      setSearchLoading(true);
      setSearchError("");
      setHasSearched(true);

      const response = await fetch(
        `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const data = await response.json();

      setSearchResults(
        data.map((item) => item.show)
      );
    } catch (err) {
      setSearchError(err.message);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  }

  const filteredShows =
    selectedGenre === "All"
      ? shows
      : shows.filter((show) =>
          show.genres?.includes(selectedGenre)
        );

  const watchlistShows = [
    ...shows,
    ...searchResults,
  ].filter(
    (show, index, array) =>
      watchlist.includes(show.id) &&
      array.findIndex((item) => item.id === show.id) === index
  );

  return (
    <>
      <Navbar watchlistCount={watchlist.length} />

      <Hero
        title="SpiderMAn"
        description="Brand New Day."
        video="/Spider-Man- Brand New Day (2026) 4K - THE FULL HULK FIGHT!!! (3-9) - Movieclips.mp4"
      />

      {/* Search */}
      <section className="search-section">
        <h2>Search Shows</h2>

        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search for a show..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
          />

          <button type="submit" disabled={searchLoading}>
            {searchLoading ? "Searching..." : "Search"}
          </button>
        </form>

        {searchLoading && <p>Searching...</p>}

        {searchError && <p>{searchError}</p>}

        {hasSearched && !searchLoading && !searchError && (
          searchResults.length > 0 ? (
            <ShowRow
              title={`Search Results (${searchResults.length})`}
              shows={searchResults}
            />
          ) : (
            <p>No shows found.</p>
          )
        )}
      </section>

      {/* Watchlist */}
      <section id="watchlist-section">
        {watchlistShows.length > 0 ? (
          <ShowRow
            title="My Watchlist"
            shows={watchlistShows}
          />
        ) : (
          <div className="empty-watchlist">
            <h2>My Watchlist</h2>
            <p>Your Watchlist is empty.</p>
          </div>
        )}
      </section>

      {/* Genres */}
      <div className="genre-filter">
        {genres.map((genre) => (
          <button
            key={genre}
            className={selectedGenre === genre ? "active" : ""}
            onClick={() => setSelectedGenre(genre)}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* All Shows */}
      <div id="movies-section">
        {loading && <p>Loading shows...</p>}

        {error && (
          <p className="error-message">{error}</p>
        )}

        {!loading && !error && (
          <ShowRow
            title={
              selectedGenre === "All"
                ? "All Shows"
                : selectedGenre
            }
            shows={filteredShows}
          />
        )}
      </div>

      <Footer />
    </>
  );
}

function App() {
  const [shows, setShows] = useState([]);
  const [watchlist, setWatchlist] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchShows() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://api.tvmaze.com/shows"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch shows");
        }

        const data = await response.json();

        setShows(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchShows();
  }, []);

  function toggleWatchlist(showId) {
    setWatchlist((currentWatchlist) => {
      if (currentWatchlist.includes(showId)) {
        return currentWatchlist.filter(
          (id) => id !== showId
        );
      }

      return [...currentWatchlist, showId];
    });
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              shows={shows}
              loading={loading}
              error={error}
              watchlist={watchlist}
              toggleWatchlist={toggleWatchlist}
            />
          }
        />

        <Route
          path="/show/:id"
          element={
            <>
              <Navbar watchlistCount={watchlist.length} />

              <ShowPage
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />

              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
