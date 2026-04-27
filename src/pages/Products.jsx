import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

function Products({ cart, setCart }) {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*");

    if (error) {
      console.error("Error fetching products:", error);
    } else {
      setProducts(data);
    }
  }

  // ➕ Add item
  function addToCart(product) {
    setCart([...cart, product]);
  }

  // ➖ Remove ONE item
  function removeFromCart(productId) {
    const index = cart.findIndex(item => item.id === productId);

    if (index !== -1) {
      const updatedCart = [...cart];
      updatedCart.splice(index, 1);
      setCart(updatedCart);
    }
  }

  return (
    <div className="products-page">
      <h2>Products Page</h2>
      <p>Browse our selection of sneakers, casual shoes, and athletic footwear.</p>

      <div className="product-grid">
        {products.map((product) => {
          // Count how many of this item are in cart
          const quantity = cart.filter(item => item.id === product.id).length;

          return (
            <div className="product-card" key={product.id}>
              {product.image_url && (
                <img src={product.image_url} alt={product.name} />
              )}

              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p>Price: ${product.price}</p>

              {/* Quantity Display */}
              <p>In Cart: {quantity}</p>

              {/* Buttons */}
              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>

              <button
                onClick={() => removeFromCart(product.id)}
                disabled={quantity === 0}
              >
                Remove from Cart
              </button>
            </div>
          );
        })}
      </div>

      {/* Checkout Button */}
      <div>
        <button onClick={() => navigate("/checkout")}>
          View Cart / Checkout
        </button>
      </div>
    </div>
  );
}

export default Products;