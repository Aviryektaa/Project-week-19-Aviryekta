import { useEffect, useState } from "react";
import { getProducts, addProduct, deleteProduct } from "../services/products";
import "../styles/products.css";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", quantity: "" });
  const [search, setSearch] = useState("");

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = async (e) => {
    e.preventDefault();
    const newProduct = await addProduct({
      name: form.name,
      price: Number(form.price),
      quantity: Number(form.quantity),
    });
    setProducts([...products, newProduct]);
    setForm({ name: "", price: "", quantity: "" });
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    setProducts(products.filter((p) => p.id !== id));
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products-container">
      <h2>مدیریت کالاها</h2>

      <div className="products-actions">
        <input
          type="text"
          placeholder="🔍 جستجوی کالا..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <form onSubmit={handleAdd} className="add-form">
          <input
            name="name"
            placeholder="نام کالا"
            value={form.name}
            onChange={handleChange}
          />
          <input
            name="price"
            type="number"
            placeholder="قیمت"
            value={form.price}
            onChange={handleChange}
          />
          <input
            name="quantity"
            type="number"
            placeholder="موجودی"
            value={form.quantity}
            onChange={handleChange}
          />
          <button type="submit">➕ افزودن محصول</button>
        </form>
      </div>

      <table className="products-table">
        <thead>
          <tr>
            <th>نام کالا</th>
            <th>قیمت</th>
            <th>موجودی</th>
            <th>شناسه</th>
            <th>عملیات</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.price ? p.price.toLocaleString() : "—"} تومان</td>
              <td>{p.quantity ?? "—"}</td>
              <td>{p.id.slice(0, 6)}...</td>
              <td>
                <button className="edit-btn">✏️</button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(p.id)}
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
