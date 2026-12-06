
import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import ShowModal from "./components/ShowModal";
import Footer from "./components/footer";

import shows from "./data/shows";

function App() {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedShow, setSelectedShow] = useState(null);
  const [watchlist, setWatchlist] = useState([]);

  const genres = [
    "All",
    "Action",
    "Comedy",
    "Drama",
    "Sci-Fi",
    "Animation",
    "Horror",
    "Fantasy",
  ];

  // Filter movies by genre
  const filteredShows =
    selectedGenre === "All"
      ? shows
      : shows.filter((show) => show.genre === selectedGenre);

  // Get movies from watchlist
  const watchlistShows = shows.filter((show) =>
    watchlist.includes(show.id)
  );

  // Add or remove movies
  function toggleWatchlist(showId) {
    setWatchlist((currentWatchlist) => {
      if (currentWatchlist.includes(showId)) {
        return currentWatchlist.filter((id) => id !== showId);
      }

      return [...currentWatchlist, showId];
    });
  }

  return (
    <>
      <Navbar watchlistCount={watchlist.length} />

      <Hero
        title="SpiderMAn"
        description="Brand New Day."
        video="/Spider-Man- Brand New Day (2026) 4K - THE FULL HULK FIGHT!!! (3-9) - Movieclips.mp4"
      />

      {/* My Watchlist */}
      <section id="watchlist-section">
        {watchlistShows.length > 0 ? (
          <ShowRow
            title="My Watchlist"
            shows={watchlistShows}
            onSelect={setSelectedShow}
          />
        ) : (
          <div className="empty-watchlist">
            <h2>My Watchlist</h2>
            <p>Your Watchlist is empty. Add movies you want to watch!</p>
          </div>
        )}
      </section>

      {/* Genre Filters */}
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

      {/* Movies */}
      <div id="movies-section">
        <ShowRow
          title={selectedGenre === "All" ? "All Shows" : selectedGenre}
          shows={filteredShows}
          onSelect={setSelectedShow}
        />
      </div>

      {/* Movie Details */}
      {selectedShow && (
        <ShowModal
          show={selectedShow}
          onClose={() => setSelectedShow(null)}
          isInWatchlist={watchlist.includes(selectedShow.id)}
          onToggleWatchlist={() => toggleWatchlist(selectedShow.id)}
        />
      )}

      <Footer />
    </>
  );
}

export default App;
