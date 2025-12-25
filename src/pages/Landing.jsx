import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{ marginTop: "350px" }}>
      <h1>Welcome to PopX</h1>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <button
        className="primary"
        style={{ marginBottom: "9px" }}
        onClick={() => navigate("/signup")}
      >
        Create Account
      </button>

      <button
        className="secondary"
        onClick={() => navigate("/login")}
      >
        Already Registered? Login
      </button>
    </div>
  );
}
