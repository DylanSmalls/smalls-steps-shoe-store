import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

function Checkout({ cart, setCart }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      alert("You must be logged in to checkout.");
      navigate("/login");
    } else {
      setUser(data.user);
    }
  }

  // ➕ Add one item
  function addToCart(product) {
    setCart([...cart, product]);
  }

  // ➖ Remove one item
  function removeFromCart(productId) {
    const index = cart.findIndex((item) => item.id === productId);

    if (index !== -1) {
      const updatedCart = [...cart];
      updatedCart.splice(index, 1);
      setCart(updatedCart);
    }
  }

  // 🧾 Unique items (for receipt)
  const uniqueItems = cart.filter((item, index, self) => {
    return index === self.findIndex((product) => product.id === item.id);
  });

  // 💰 Total
  const total = cart.reduce((sum, item) => {
    return sum + Number(item.price);
  }, 0);

  // 📦 Place order + update stock
  async function handlePlaceOrder() {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    for (const item of uniqueItems) {
      const quantity = cart.filter(
        (cartItem) => cartItem.id === item.id
      ).length;

      const newStock = item.stock_quantity - quantity;

      // ⚠️ Prevent negative stock
      if (newStock < 0) {
        alert(`${item.name} does not have enough stock.`);
        return;
      }

      const { error } = await supabase
        .from("products")
        .update({ stock_quantity: newStock })
        .eq("id", item.id);

      if (error) {
        console.error("Error updating stock:", error);
        alert("There was a problem placing your order.");
        return;
      }
    }

    alert("Order placed successfully!");
    setCart([]);
    navigate("/products");
  }

  return (
    <div className="checkout-page">
      <h2>Checkout Page</h2>

      {user && (
        <div>
          <p>Logged in as: {user.email}</p>

          <h3>Receipt / Cart Summary</h3>

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <div>
              {uniqueItems.map((item) => {
                const quantity = cart.filter(
                  (cartItem) => cartItem.id === item.id
                ).length;

                const itemTotal = Number(item.price) * quantity;

                return (
                  <div className="receipt-item" key={item.id}>
                    <h4>{item.name}</h4>
                    <p>Price: ${Number(item.price).toFixed(2)}</p>
                    <p>Quantity: {quantity}</p>
                    <p>Item Total: ${itemTotal.toFixed(2)}</p>

                    <button onClick={() => addToCart(item)}>
                      Add One
                    </button>

                    <button onClick={() => removeFromCart(item.id)}>
                      Remove One
                    </button>
                  </div>
                );
              })}

              <hr />

              <h3>Total: ${total.toFixed(2)}</h3>

              <button onClick={handlePlaceOrder}>
                Place Order
              </button>
            </div>
          )}

          <button onClick={() => navigate("/products")}>
            Back to Products
          </button>
        </div>
      )}
    </div>
  );
}

export default Checkout;