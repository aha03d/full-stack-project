import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { userSchemaValidation } from "../Validations/UserValidations";
import { useDispatch } from "react-redux";
import { registerUser } from "../Features/UserSlice";
import logo from "../Images/logoGS.PNG";
import "./login.css";
import { Button } from "reactstrap";


const Register = ({ isOpen = true, onClose, onOpenLogin }) => {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const {
    register: formRegister,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(userSchemaValidation),
  });

  // Do not render if modal is closed
  if (!isOpen) return null;

  const onSubmit = async () => {
    // Check password match
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // User data with default role
    const userData = {
      name,
      email,
      password,
      role: "user",
    };

    const resultAction = await dispatch(registerUser(userData));

    if (resultAction.meta.requestStatus === "fulfilled") {
      alert("User registered successfully!");

      onClose();       
      onOpenLogin();   
    } else {
      alert(resultAction.payload || "Registration failed");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="login-form-box">
          <button className="close-button" onClick={onClose}>
            ×
          </button>

          <img src={logo} alt="Logo" />

          <form className="div-form" onSubmit={handleSubmit(onSubmit)}>
            <h2>Create Account</h2>

            {/* Name */}
            <div className="form-group">
              <input
                type="text"
                placeholder="Enter your name..."
                {...formRegister("name", {
                  onChange: (e) => setName(e.target.value),
                })}
              />
              <p className="error">{errors.name?.message}</p>
            </div>

            {/* Email */}
            <div className="form-group">
              <input
                type="text"
                placeholder="Enter your email..."
                {...formRegister("email", {
                  onChange: (e) => setEmail(e.target.value),
                })}
              />
              <p className="error">{errors.email?.message}</p>
            </div>

            {/* Password */}
            <div className="form-group">
              <input
                type="password"
                placeholder="Enter your password..."
                {...formRegister("password", {
                  onChange: (e) => setPassword(e.target.value),
                })}
              />
              <p className="error">{errors.password?.message}</p>
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <input
                type="password"
                placeholder="Confirm your password..."
                {...formRegister("confirmPassword", {
                  onChange: (e) => setConfirmPassword(e.target.value),
                })}
              />
              <p className="error">{errors.confirmPassword?.message}</p>
            </div>

             <Button className="button"
                  style={{ backgroundColor: "#59a279ff", borderColor: "#59a279ff" }}>
                  Register
                </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
