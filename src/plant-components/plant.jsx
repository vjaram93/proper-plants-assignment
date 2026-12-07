export default function PlantCard({ plant, addToCart }) {
  return (
    <section>
      <figure>{plant.image}</figure>
      <h3>{plant.name}</h3>
      <button onClick={() => addToCart(plant)}>Add to Cart</button>
    </section>
  );
}
