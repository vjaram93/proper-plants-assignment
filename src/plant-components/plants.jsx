import PlantCard from "./plant";

export default function PlantDisplay({ plants, addToCart }) {
  return (
    <section>
      <h2>Plants</h2>
      <ul>
        {plants.map((plant) => (
          <PlantCard key={plant.id} plant={plant} addToCart={addToCart} />
        ))}
      </ul>
    </section>
  );
}
