import { getData, setData } from "./api";
import users from "../data/users.json";

export const login = ({ username, password }) => {
  const storedUsers = getData("users") || users;
  const user = storedUsers.find(
    (u) => u.username === username && u.password === password
  );
  if (user) {
    localStorage.setItem("token", "fake-jwt-token");
    return Promise.resolve({ token: "fake-jwt-token" });
  }
  return Promise.reject("Invalid credentials");
};

export const registerUser = ({ username, password }) => {
  const storedUsers = getData("users") || users;
  if (storedUsers.find((u) => u.username === username)) {
    return Promise.reject("User already exists");
  }
  const newUser = { id: Date.now().toString(), username, password };
  storedUsers.push(newUser);
  setData("users", storedUsers);
  return Promise.resolve({ message: "User registered successfully" });
};
