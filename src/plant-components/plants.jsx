import PlantCard from "./plant";
import "./plants.css";

export default function PlantDisplay({ plants, addToCart }) {
  return (
    <section className="plants">
      <h2>Plants</h2>
      <ul className="plants">
        {plants.map((plant) => (
          <PlantCard key={plant.id} plant={plant} addToCart={addToCart} />
        ))}
      </ul>
    </section>
  );
}
