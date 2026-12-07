export default function PlantCard({ plant, addToCart }) {
  return (
    <ul className="plant">
      <figure>{plant.image}</figure>
      <h3>{plant.name}</h3>
      <button className="addButton" onClick={() => addToCart(plant)}>
        Add to Cart
      </button>
    </ul>
  );
}
