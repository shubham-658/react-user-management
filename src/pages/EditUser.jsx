import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import UserForm from "../Components/UserForm";

import {
  getUserById,
  updateUser,
} from "../services/userService";
import Loader from "../Components/Loader";

function EditUser() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    const foundUser =
      getUserById(id);

    setUser(foundUser);
  }, [id]);

  const handleSubmit = (formData) => {
    setLoading(true);

    try {
      updateUser(id, formData);

      alert(
        "User Updated Successfully"
      );

      navigate("/users");
    } catch (error) {
      alert("Failed to update user");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <Loader />;
  }

  return (
    <div className="container">
      <h2>Edit User</h2>

      <UserForm
        initialData={user}
        onSubmit={handleSubmit}
        loading={loading}
      />
    </div>
  );
}

export default EditUser;