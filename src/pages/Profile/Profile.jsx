import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import SimpleHeader from "../../components/Header/SimpleHeader";
import "./Profile.css";

export default function Profile() {
  const { user } = useContext(AuthContext);

  const navigate = useNavigate();

  return (
    <>
      <SimpleHeader />

      <div className="profile-container">
        <div className="profile-card">

          <button
            onClick={() => navigate("/")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "600",
              color: "#2563eb",
              marginBottom: "20px",
            }}
          >
            ← Back to Home
          </button>

          <h1>My Profile</h1>

          <div className="profile-row">
            <strong>Name</strong>
            <span>{user?.name}</span>
          </div>

          <div className="profile-row">
            <strong>Username</strong>
            <span>{user?.username}</span>
          </div>

          <div className="profile-row">
            <strong>Email</strong>
            <span>{user?.email}</span>
          </div>

          <div className="profile-row">
            <strong>Role</strong>

            <span
              className={
                user?.role === "admin"
                  ? "admin-role"
                  : "user-role"
              }
            >
              {user?.role === "admin"
                ? "Administrator"
                : "User"}
            </span>
          </div>

        </div>
      </div>
    </>
  );
}