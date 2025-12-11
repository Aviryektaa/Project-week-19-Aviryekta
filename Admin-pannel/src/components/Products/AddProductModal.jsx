import { useState } from "react";

export default function AddProductModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({ name: "", price: "", quantity: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      name: form.name,
      price: Number(form.price),
      quantity: Number(form.quantity),
    });
  };

  return (
    <div className="modal">
      <div className="modal-card" dir="rtl">
        <h3>ایجاد محصول جدید</h3>
        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="نام کالا" value={form.name} onChange={handleChange} />
          <input name="quantity" type="number" placeholder="تعداد موجودی" value={form.quantity} onChange={handleChange} />
          <input name="price" type="number" placeholder="قیمت" value={form.price} onChange={handleChange} />
          <div className="modal-actions">
            <button type="button" onClick={onClose}>لغو</button>
            <button type="submit" className="primary">ایجاد</button>
          </div>
        </form>
      </div>
    </div>
  );
}
