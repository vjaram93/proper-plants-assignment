export default function CartItemQuantity({ item, removeFromCart, addToCart }) {
  return (
    <section>
      <button onClick={() => removeFromCart(item)}>-</button>
      <span>{item.quantity}</span>
      <button onClick={() => addToCart(item)}>+</button>
    </section>
  );
}
