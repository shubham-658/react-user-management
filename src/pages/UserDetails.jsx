import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

// import Loader from "../Components/Loader";

import { getUserById } from "../services/userService";
import Loader from "../Components/Loader";

function UserDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [user, setUser] =
    useState(null);

  useEffect(() => {
    const foundUser =
      getUserById(id);

    setUser(foundUser);
  }, [id]);

  if (!user) {
    return <Loader />;
  }

  return (
    <div className="container">
      <h2>User Details</h2>

      <div className="details-card">
        <div className="detail-row">
          <strong>First Name:</strong>
          <span>
            {user.firstName}
          </span>
        </div>

        <div className="detail-row">
          <strong>Last Name:</strong>
          <span>
            {user.lastName}
          </span>
        </div>

        <div className="detail-row">
          <strong>Email:</strong>
          <span>{user.email}</span>
        </div>

        <div className="detail-row">
          <strong>Phone:</strong>
          <span>{user.phone}</span>
        </div>

        <div className="detail-row">
          <strong>Role:</strong>
          <span>{user.role}</span>
        </div>

        <button
          className="back-btn"
          onClick={() =>
            navigate("/users")
          }
        >
          Back
        </button>
      </div>
    </div>
  );
}

export default UserDetails;