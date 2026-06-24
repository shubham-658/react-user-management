import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserForm from "../Components/UserForm";
import { addUser } from "../services/userService";

function AddUser() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const handleSubmit = (formData) => {
    setLoading(true);

    try {
      addUser(formData);

      alert("User Added Successfully");

      navigate("/users");
    } catch (error) {
      alert("Failed to add user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>Add User</h2>

      <UserForm
        onSubmit={handleSubmit}
        loading={loading}
      />
    </div>
  );
}

export default AddUser;