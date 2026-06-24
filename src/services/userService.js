
import axios from "axios";

const API_URL = "https://dummyjson.com/users";
const STORAGE_KEY = "users";

export const initializeUsers = async () => {
  const localUsers = localStorage.getItem(STORAGE_KEY);

  if (localUsers) {
    return JSON.parse(localUsers);
  }

  const response = await axios.get(API_URL);

  const users = response.data.users.map((user) => ({
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
    role: user.role || "user",
  }));

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(users)
  );

  return users;
};

export const getUsers = () => {
  return JSON.parse(
    localStorage.getItem(STORAGE_KEY)
  ) || [];
};

export const getUserById = (id) => {
  const users = getUsers();

  return users.find(
    (user) => user.id === Number(id)
  );
};

export const addUser = (userData) => {
  const users = getUsers();

  const newUser = {
    ...userData,
    id: Date.now(),
  };

  users.push(newUser);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(users)
  );

  return newUser;
};

export const updateUser = (id, userData) => {
  const users = getUsers();

  const updatedUsers = users.map((user) =>
    user.id === Number(id)
      ? { ...user, ...userData }
      : user
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedUsers)
  );
};

export const deleteUser = (id) => {
  const users = getUsers();

  const updatedUsers = users.filter(
    (user) => user.id !== Number(id)
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedUsers)
  );
};