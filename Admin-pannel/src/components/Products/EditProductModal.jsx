import { useEffect, useState } from "react";

export default function EditProductModal({ item, onClose, onSubmit }) {
  const [form, setForm] = useState({ name: "", quantity: "", price: "" });

  useEffect(() => {
    setForm({
      name: item?.name ?? "",
      quantity: item?.quantity ?? "",
      price: item?.price ?? "",
    });
  }, [item]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      name: form.name,
      quantity: Number(form.quantity),
      price: Number(form.price),
    });
  };

  return (
    <div className="modal">
      <div className="modal-card" dir="rtl">
        <h3>ویرایش اطلاعات</h3>
        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="نام کالا" value={form.name} onChange={handleChange} />
          <input name="quantity" type="number" placeholder="تعداد موجودی" value={form.quantity} onChange={handleChange} />
          <input name="price" type="number" placeholder="قیمت" value={form.price} onChange={handleChange} />
          <div className="modal-actions">
            <button type="button" onClick={onClose}>انصراف</button>
            <button type="submit" className="primary">ثبت اطلاعات جدید</button>
          </div>
        </form>
      </div>
    </div>
  );
}
