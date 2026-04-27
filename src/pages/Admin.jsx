import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

function Admin() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [editingProductId, setEditingProductId] = useState(null);

  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image_url: "",
    stock_quantity: "",
  });

  const adminEmails = ["dylan.a.smalls@gmail.com"];

  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      navigate("/login");
      return;
    }

    if (!adminEmails.includes(data.user.email)) {
      alert("Access denied. Admins only.");
      navigate("/");
      return;
    }

    fetchProducts();
  }

  async function fetchProducts() {
    const { data, error } = await supabase.from("products").select("*");

    if (error) {
      console.error("Error fetching products:", error);
    } else {
      setProducts(data);
    }
  }

  async function addProduct(e) {
    e.preventDefault();

    const { error } = await supabase.from("products").insert([
      {
        name: newProduct.name,
        description: newProduct.description,
        price: Number(newProduct.price),
        category: newProduct.category,
        image_url: newProduct.image_url,
        stock_quantity: Number(newProduct.stock_quantity),
      },
    ]);

    if (error) {
      console.error("Error adding product:", error);
    } else {
      resetForm();
      fetchProducts();
    }
  }

  function editProduct(product) {
    setEditingProductId(product.id);

    setNewProduct({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image_url: product.image_url || "",
      stock_quantity: product.stock_quantity,
    });
  }

  async function updateProduct(e) {
    e.preventDefault();

    const { error } = await supabase
      .from("products")
      .update({
        name: newProduct.name,
        description: newProduct.description,
        price: Number(newProduct.price),
        category: newProduct.category,
        image_url: newProduct.image_url,
        stock_quantity: Number(newProduct.stock_quantity),
      })
      .eq("id", editingProductId);

    if (error) {
      console.error("Error updating product:", error);
    } else {
      resetForm();
      fetchProducts();
    }
  }

  async function deleteProduct(id) {
    const { error } = await supabase.from("products").delete().eq("id", id);

    if (error) {
      console.error("Error deleting product:", error);
    } else {
      fetchProducts();
    }
  }

  function resetForm() {
    setEditingProductId(null);
    setNewProduct({
      name: "",
      description: "",
      price: "",
      category: "",
      image_url: "",
      stock_quantity: "",
    });
  }

  return (
    <div>
      <h2>Admin Page</h2>
      <p>Manage products, users, and store information here.</p>

      <h3>{editingProductId ? "Edit Product" : "Add New Product"}</h3>

      <form
        onSubmit={editingProductId ? updateProduct : addProduct}
        className="admin-form"
      >
        <input
          type="text"
          placeholder="Product name"
          value={newProduct.name}
          onChange={(e) =>
            setNewProduct({ ...newProduct, name: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Description"
          value={newProduct.description}
          onChange={(e) =>
            setNewProduct({ ...newProduct, description: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct({ ...newProduct, price: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Category"
          value={newProduct.category}
          onChange={(e) =>
            setNewProduct({ ...newProduct, category: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Image URL"
          value={newProduct.image_url}
          onChange={(e) =>
            setNewProduct({ ...newProduct, image_url: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Stock quantity"
          value={newProduct.stock_quantity}
          onChange={(e) =>
            setNewProduct({
              ...newProduct,
              stock_quantity: e.target.value,
            })
          }
        />

        <button type="submit">
          {editingProductId ? "Update Product" : "Add Product"}
        </button>
      </form>

      <h3>Current Products</h3>

      <button onClick={fetchProducts}>
        Refresh Products / Stock
      </button>

      {products.map((product) => (
        <div className="admin-product" key={product.id}>
          <h4>{product.name}</h4>
          <p>{product.description}</p>
          <p>Price: ${product.price}</p>
          <p>Stock: {product.stock_quantity}</p>

          <div className="admin-buttons">
            <button onClick={() => editProduct(product)}>Edit</button>
            <button onClick={() => deleteProduct(product.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Admin;