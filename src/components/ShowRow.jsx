
import ShowCard from "./ShowCard";

function ShowRow({ title, shows, onSelect }) {
  return (
    <section className="show-section">
      <h2>{title}</h2>

      <div className="shows-container">
        {shows.map((show) => (
          <ShowCard
            key={show.id}
            show={show}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}

export default ShowRow;
