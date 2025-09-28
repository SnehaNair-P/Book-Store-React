import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import "./Register.css";
import logo from "../Components/Buyer/Navbar/Images/logo.png";
import books from "./Images/bookimage.jpg";
import LoginModal from "./Login";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import api from "../utils/BaseUrl.js";

// ✅ Validation Schema
const RegisterSchema = Yup.object().shape({
  name: Yup.string().min(3, "Name must be at least 3 characters").required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  gender: Yup.string().required("Please select your gender"),
  password: Yup.string().required("Password is required"), // no min length yet
  role: Yup.string().required("Please select a role"),
});

function Register() {
  const navigate = useNavigate();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      const response = await api.post("/auth/register", values, {
        withCredentials: true,
      });

      setMessage("Registered successfully!");
      setError("");
      console.log("Registration response:", response.data);

      setShowLoginModal(true);
      resetForm();
    } catch (err) {
      const backendMessage = err.response?.data?.message || "Registration failed.";
      console.error("Registration failed:", backendMessage);
      setMessage("");
      setError(backendMessage);

      if (backendMessage.includes("Email already exists")) {
        alert("This email is already registered. Please log in or use a different email.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleLoginSuccess = () => {
    console.log("Login successful!");
    setShowLoginModal(false);
    navigate("/home");
  };

  return (
    <>
      <div className="Navbar-register">
        <img src={logo} alt="logo" />
        <h1>BookStore</h1>
        <h5>Books for all</h5>
      </div>

      <div className="register-page">
        <div className="image-section">
          <img src={books} alt="books" />
        </div>

        <div className="register-container">
          <h2>Create Your Account</h2>

          <Formik
            initialValues={{
              name: "",
              email: "",
              gender: "",
              password: "",
              role: "",
            }}
            validationSchema={RegisterSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="register-form">
                <label>Name</label>
                <Field type="text" name="name" placeholder="Enter your full name" />
                <ErrorMessage name="name" component="div" className="error-msg" />

                <label>Email</label>
                <Field type="email" name="email" placeholder="Enter your email" autoComplete="off" />
                <ErrorMessage name="email" component="div" className="error-msg" />

                <label>Gender</label>
                <Field as="select" name="gender">
                  <option value="">Select Gender</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                </Field>
                <ErrorMessage name="gender" component="div" className="error-msg" />

                <label>Password</label>
                <Field type="password" name="password" placeholder="Enter your password" autoComplete="New-Password" />
                <ErrorMessage name="password" component="div" className="error-msg" />

                <label>Role</label>
                <Field as="select" name="role">
                  <option value="">Select Role</option>
                  <option value="buyer">Buyer</option>
                  <option value="seller">Seller</option>
                </Field>
                <ErrorMessage name="role" component="div" className="error-msg" />

                <button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Registering..." : "Register"}
                </button>

                {message && <p className="success-msg">{message}</p>}
                {error && <p className="error-msg">{error}</p>}
              </Form>
            )}
          </Formik>

          <h6>
            Already have an account?{" "}
            <button
              type="button"
              className="login-button"
              onClick={() => setShowLoginModal(true)}
            >
              Login
            </button>
          </h6>

          <LoginModal
            show={showLoginModal}
            onHide={() => setShowLoginModal(false)}
            onLoginSuccess={handleLoginSuccess}
          />
        </div>
      </div>
    </>
  );
}

export default Register;
