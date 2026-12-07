export default function CartItemQuantity({ item, removeFromCart, addToCart }) {
  return (
    <section className="cart-item-quantity">
      <button className="cartButton" onClick={() => removeFromCart(item)}>
        -
      </button>
      <span>{item.quantity}</span>
      <button className="cartButton" onClick={() => addToCart(item)}>
        +
      </button>
    </section>
  );
}
