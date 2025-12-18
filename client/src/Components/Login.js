import React, { useState, useEffect } from "react";
import "./login.css";
import logo from "../Images/logoGS.PNG";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchemaValidation } from "../Validations/LoginValidation";
import { useDispatch } from "react-redux";
import { loginUser } from "../Features/UserSlice";
import { useNavigate } from "react-router-dom";
import { Button } from "reactstrap";


const Login = ({ isOpen = true, onClose, setUser }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset, // ✅ reset form fields
  } = useForm({
    resolver: yupResolver(loginSchemaValidation),
  });

  // Clear form fields when modal opens
  useEffect(() => {
    if (isOpen) {
      setEmail("");
      setPassword("");
      reset();
    }
  }, [isOpen, reset]);

  if (!isOpen) return null;

  const onSubmit = async () => {
    const userData = { email, password };

    const result = await dispatch(loginUser(userData));

    if (loginUser.fulfilled.match(result)) {
      alert("Login Successful!");

      const loggedInUser = result.payload;
      setUser(loggedInUser); // save user for header

      // Redirect based on role
      if (loggedInUser.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/list-plants");
      }

      onClose(); // close modal
    } else {
      alert(result.payload || "Invalid email or password");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="login-form-box">
          <button
            className="close-button"
            onClick={() => {
              setEmail(""); // clear email
              setPassword(""); // clear password
              reset(); // reset react-hook-form
              onClose();
            }}
          >
            ×
          </button>

          <img src={logo} alt="logo" className="login-logo" />

          <form className="div-form" onSubmit={handleSubmit(onSubmit)}>
            <h2>Sign In</h2>

            <div className="form-group">
              <input
                type="text"
                placeholder="Enter your email..."
                {...register("email")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <p className="error">{errors.email?.message}</p>
            </div>

            <div className="form-group">
              <input
                type="password"
                placeholder="Enter your password..."
                {...register("password")}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <p className="error">{errors.password?.message}</p>
            </div>

            <Button className="button"
                  style={{ backgroundColor: "#59a279ff", borderColor: "#59a279ff" }}>
                  Sign In
                </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
