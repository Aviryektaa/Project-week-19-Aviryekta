import { useEffect, useState } from "react";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../services/products";
import "../styles/products.css";



export default function ProductsPage({ adminName = "میلاد عظیمی", adminRole = "مدیر" }) {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", quantity: "" });
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const pageSize = 6;

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleAddClick = () => {
    setForm({ name: "", price: "", quantity: "" });
    setShowAddModal(true);
  };

  const handleSubmitAdd = async (e) => {
    e.preventDefault();
    const newProduct = await addProduct({
      name: form.name.trim() || "بدون نام",
      price: Number(form.price) || 0,
      quantity: Number(form.quantity) || 0,
    });
    setProducts([...products, newProduct]);
    setShowAddModal(false);
  };

  const handleEditClick = (product) => {
    setEditId(product.id);
    setForm({
      name: product.name,
      price: product.price,
      quantity: product.quantity,
    });
    setShowEditModal(true);
  };

  const handleSubmitEdit = async (e) => {
    e.preventDefault();
    const updated = await updateProduct(editId, {
      name: form.name.trim(),
      price: Number(form.price),
      quantity: Number(form.quantity),
    });
    setProducts(products.map((p) => (p.id === editId ? updated : p)));
    setEditId(null);
    setForm({ name: "", price: "", quantity: "" });
    setShowEditModal(false);
  };

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    await deleteProduct(selectedId);
    setProducts(products.filter((p) => p.id !== selectedId));
    setShowDeleteModal(false);
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="products-container">
      {/* 🔍 سرچ + پروفایل مدیر داخل یک کادر */}
      <div className="search-profile-box">
        <input
          type="text"
          className="search-input"
          placeholder="...جستجوی محصول "
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <div className="divider"></div>

        <div className="profile-card">
          <div className="avatar">{adminName.charAt(0)}</div>
          <div className="info">
            <div className="name">{adminName}</div>
            <div className="role">{adminRole}</div>
          </div>
        </div>
      </div>

      {/* تیتر + دکمه افزودن در یک خط */}
      <div className="header-row">
        <h2>مدیریت کالا</h2>
        <button className="add-btn" onClick={handleAddClick}>
افزودن محصول       
        </button>
      </div>

      {/* جدول */}
      <table className="products-table">
        <thead>
          <tr>
            <th>نام کالا</th>
            <th>موجودی</th>
            <th>قیمت</th>
            <th>شناسه کالا</th>
            <th>  </th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.quantity}</td>
              <td>{p.price.toLocaleString()} تومان</td>
              <td>{p.id}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEditClick(p)}>
                  ✏️
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDeleteClick(p.id)}
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
          {paginated.length === 0 && (
            <tr>
              <td colSpan="5" style={{ padding: 16, color: "#6b7280" }}>
                محصولی یافت نشد.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* pagination */}
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={page === i + 1 ? "active" : ""}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* modal افزودن */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>ایجاد محصول جدید</h3>
            <form onSubmit={handleSubmitAdd} className="modal-form">
              <input name="name" placeholder="نام کالا" value={form.name} onChange={handleChange} />
              <input name="price" type="number" placeholder="قیمت" value={form.price} onChange={handleChange} />
              <input name="quantity" type="number" placeholder="تعداد موجودی" value={form.quantity} onChange={handleChange} />
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowAddModal(false)}>انصراف</button>
                <button type="submit" className="confirm-btn">ثبت محصول</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* modal ویرایش */}
      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>ویرایش اطلاعات محصول</h3>
            <form onSubmit={handleSubmitEdit} className="modal-form">
              <input name="name" placeholder="نام کالا" value={form.name} onChange={handleChange} />
              <input name="price" type="number" placeholder="قیمت" value={form.price} onChange={handleChange} />
              <input name="quantity" type="number" placeholder="تعداد موجودی" value={form.quantity} onChange={handleChange} />
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowEditModal(false)}>انصراف</button>
                <button type="submit" className="confirm-btn">ثبت اطلاعات جدید</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* modal حذف */}
      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>آیا از حذف این محصول مطمئنی؟</h3>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowDeleteModal(false)}>لغو</button>
              <button className="delete-btn" onClick={handleConfirmDelete}>حذف</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
