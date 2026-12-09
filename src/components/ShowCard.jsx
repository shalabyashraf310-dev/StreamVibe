
import { Link } from "react-router-dom";

function ShowCard({ show }) {
  return (
    <Link
      to={`/show/${show.id}`}
      className="show-card"
    >
      <img
        src={
          show.image?.medium ||
          "/placeholder.png"
        }
        alt={show.name}
        loading="lazy"
      />

      <h3>{show.name}</h3>

      <p>
        {show.genres?.join(" • ") || "Unknown Genre"}
      </p>

      <p>
        {show.premiered?.slice(0, 4) || "Unknown Year"}
      </p>

      <p>
        ⭐ {show.rating?.average ?? "Not Rated"}
      </p>
    </Link>
  );
}

export default ShowCard;
