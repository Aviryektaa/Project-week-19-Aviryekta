import api from "./api";

// گرفتن لیست سفارش‌ها
export const getOrders = async () => {
  const { data } = await api.get("/orders");
  return data;
};

// افزودن سفارش
export const addOrder = async (order) => {
  const { data } = await api.post("/orders", order);
  return data;
};

// ویرایش سفارش
export const updateOrder = async (id, order) => {
  const { data } = await api.put(`/orders/${id}`, order);
  return data;
};

// حذف سفارش
export const deleteOrder = async (id) => {
  await api.delete(`/orders/${id}`);
};
