
function Navbar({ watchlistCount }) {
  function goToWatchlist() {
    document.getElementById("watchlist-section")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <nav className="navbar">
      <h2>StreamVibe</h2>

      <ul>
        <li>Home</li>
        <li>Movies</li>
        <li>Series</li>

        <li className="my-list" onClick={goToWatchlist}>
          My List
          <span className="watchlist-count">
            {watchlistCount}
          </span>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
