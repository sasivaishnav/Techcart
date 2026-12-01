import { Link } from "react-router-dom";
import SimpleHeader from "../../components/Header/SimpleHeader";
import "./Unauthorized.css";

export default function Unauthorized() {
  return (
    <>
      <SimpleHeader />

      <div className="unauthorized-container">
        <div className="unauthorized-card">

          <div className="error-code">
            403
          </div>

          <h1>Unauthorized Access</h1>

          <p>
            Sorry, you don't have permission to
            access this page.
          </p>

          <Link
            to="/"
            className="home-btn"
          >
            Back to Home
          </Link>

        </div>
      </div>
    </>
  );
}