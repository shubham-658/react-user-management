import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../Components/Loader";

import {
  initializeUsers,
  getUsers,
  deleteUser,
} from "../services/userService";

function UserList() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] =
    useState([]);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);

      await initializeUsers();

      const data = getUsers();

      setUsers(data);
      setFilteredUsers(data);
    } catch (err) {
      setError(
        "Failed to load users. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let result = [...users];

    if (search) {
      result = result.filter((user) =>
        `${user.firstName} ${user.lastName}`
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (roleFilter) {
      result = result.filter(
        (user) => user.role === roleFilter
      );
    }

    setFilteredUsers(result);
  }, [search, roleFilter, users]);

  const handleDelete = (id) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this user?"
      );

    if (!confirmDelete) return;

    deleteUser(id);

    const updatedUsers = users.filter(
      (user) => user.id !== id
    );

    setUsers(updatedUsers);
  };

  if (loading) return <Loader />;

  return (
    <div className="container">
      <div className="header">
        <h1>User Management</h1>

        <Link
          to="/users/add"
          className="add-btn"
        >
          Add User
        </Link>
      </div>

      {error && (
        <div className="error-box">
          {error}
        </div>
      )}

      <div className="filters">
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={roleFilter}
          onChange={(e) =>
            setRoleFilter(e.target.value)
          }
        >
          <option value="">
            All Roles
          </option>

          <option value="admin">
            Admin
          </option>

          <option value="user">
            User
          </option>
        </select>
      </div>

      {filteredUsers.length === 0 ? (
        <h3>No Users Found</h3>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    {user.firstName}{" "}
                    {user.lastName}
                  </td>

                  <td>{user.email}</td>

                  <td>{user.phone}</td>

                  <td>{user.role}</td>

                  <td className="actions">
                    <Link
                      to={`/users/${user.id}`}
                      className="view-btn"
                    >
                      View
                    </Link>

                    <Link
                      to={`/users/edit/${user.id}`}
                      className="edit-btn"
                    >
                      Edit
                    </Link>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(user.id)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default UserList;