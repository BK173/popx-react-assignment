import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div style={{ marginTop: "80px" }}>
      <h1>Signin to your PopX account</h1>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <input type="email" placeholder="Enter email address" />
      <input type="password" placeholder="Enter password" />

      <button
        className="disabled"
        onClick={() => navigate("/profile")}
      >
        Login
      </button>
    </div>
  );
}
