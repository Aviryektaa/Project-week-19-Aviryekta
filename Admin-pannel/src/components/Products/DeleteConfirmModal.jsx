export default function DeleteConfirmModal({ onClose, onConfirm }) {
  return (
    <div className="modal">
      <div className="modal-card" dir="rtl">
        <p>آیا از حذف این محصول مطمئنید؟</p>
        <div className="modal-actions">
          <button onClick={onClose}>لغو</button>
          <button className="danger" onClick={onConfirm}>حذف</button>
        </div>
      </div>
    </div>
  );
}
