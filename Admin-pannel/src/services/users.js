import api from "./api";

// گرفتن لیست کاربران
export const getUsers = async () => {
  const { data } = await api.get("/users");
  return data;
};

// افزودن کاربر
export const addUser = async (user) => {
  const { data } = await api.post("/users", user);
  return data;
};

// ویرایش کاربر
export const updateUser = async (id, user) => {
  const { data } = await api.put(`/users/${id}`, user);
  return data;
};

// حذف کاربر
export const deleteUser = async (id) => {
  await api.delete(`/users/${id}`);
};
