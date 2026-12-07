import CartItemQuantity from "./cartItemQuantity";

export default function CartItem({ item, removeFromCart, addToCart }) {
  return (
    <li>
      <div>
        {item.image} {item.name}
      </div>
      <CartItemQuantity
        item={item}
        removeFromCart={removeFromCart}
        addToCart={addToCart}
      />
    </li>
  );
}
