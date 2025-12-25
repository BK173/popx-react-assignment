import { useState } from "react";
import "../styles/signup.css";
import { useNavigate } from "react-router-dom";


export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes", // 👈 auto selected YES
  });

  const isFormValid =
    form.name &&
    form.phone &&
    form.email &&
    form.password &&
    form.agency;

     const handleCreateAccount = () => {
    if (isFormValid) {
      navigate("/profile"); // 👈 open profile page
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1>
          Create your <br /> PopX Account
        </h1>

        <div className="field">
          <label>Full Name *</label>
          <input
            placeholder="Enter your Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
        </div>

        <div className="field">
          <label>Phone number *</label>
          <input
            placeholder="Enter your phone number"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
          />
        </div>

        <div className="field">
          <label>Email address *</label>
          <input
            placeholder="Enter your email address"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
        </div>

        <div className="field">
          <label>Password *</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
        </div>

        <div className="field">
          <label>Company name</label>
          <input
            placeholder="Enter your company name"
            value={form.company}
            onChange={(e) =>
              setForm({ ...form, company: e.target.value })
            }
          />
        </div>

        <p className="agency-title">Are you an Agency? *</p>

        <div className="radio-group">
          <label>
            <input
              type="radio"
              checked={form.agency === "yes"}
              onChange={() =>
                setForm({ ...form, agency: "yes" })
              }
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              checked={form.agency === "no"}
              onChange={() =>
                setForm({ ...form, agency: "no" })
              }
            />
            No
          </label>
        </div>

       <button
          disabled={!isFormValid}
          onClick={handleCreateAccount}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}
