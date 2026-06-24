import { useEffect, useState } from "react";

function UserForm({
  initialData,
  onSubmit,
  loading,
}) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    role: "user",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        firstName: initialData.firstName || "",
        lastName: initialData.lastName || "",
        email: initialData.email || "",
        phone: initialData.phone || "",
        role: initialData.role || "user",
      });
    }
  }, [initialData]);

  const validate = () => {
    let newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName =
        "First Name is required";
    } else if (
      formData.firstName.trim().length < 3
    ) {
      newErrors.firstName =
        "Minimum 3 characters";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName =
        "Last Name is required";
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      newErrors.email = "Email required";
    } else if (
      !emailRegex.test(formData.email)
    ) {
      newErrors.email = "Invalid email";
    }

    const phoneRegex = /^\d{10}$/;

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone required";
    } else if (
      !phoneRegex.test(formData.phone)
    ) {
      newErrors.phone =
        "Phone must be 10 digits";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form
      className="user-form"
      onSubmit={handleSubmit}
    >
      <div className="form-group">
        <label>First Name</label>

        <input
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
        />

        {errors.firstName && (
          <span className="error">
            {errors.firstName}
          </span>
        )}
      </div>

      <div className="form-group">
        <label>Last Name</label>

        <input
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
        />

        {errors.lastName && (
          <span className="error">
            {errors.lastName}
          </span>
        )}
      </div>

      <div className="form-group">
        <label>Email</label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        {errors.email && (
          <span className="error">
            {errors.email}
          </span>
        )}
      </div>

      <div className="form-group">
        <label>Phone</label>

        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />

        {errors.phone && (
          <span className="error">
            {errors.phone}
          </span>
        )}
      </div>

      <div className="form-group">
        <label>Role</label>

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
        >
          <option value="admin">
            Admin
          </option>

          <option value="user">
            User
          </option>
        </select>
      </div>

      <button
        type="submit"
        className="submit-btn"
        disabled={loading}
      >
        {loading
          ? "Please Wait..."
          : "Save User"}
      </button>
    </form>
  );
}

export default UserForm;
