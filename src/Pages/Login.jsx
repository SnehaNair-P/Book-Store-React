import React, { useEffect } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import "./Login.css";
import api from "../utils/BaseUrl.js";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

// ✅ Validation schema
const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string()
    .required("Password is required"), 
});


function LoginModal({ show, onHide, onLoginSuccess }) {
  const navigate = useNavigate();

  useEffect(() => {

  }, [show]);

  const handleSubmit = async (values, { setSubmitting, setFieldError }) => {
    try {
      const response = await api.post("/auth/login", {
        email: values.email,
        password: values.password,
      });

      if (response.data.success) {
        const { token, user } = response.data;

        // Save token & role
        localStorage.setItem("token", token || "loggedin");
        localStorage.setItem("role", user.role);
        localStorage.setItem("user", JSON.stringify(user));

        // Role-based redirect
        if (user.role === "seller") {
          navigate("/seller-home", { replace: true });
        } else {
          navigate("/home", { replace: true });
        }

        onHide(); // close modal
        onLoginSuccess();
      } else {
        setFieldError("email", "Invalid email or password");
      }
    } catch (error) {
      console.error("Login error:", error);
      setFieldError("email", "Invalid email or password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="md" centered>
      <Modal.Header closeButton>
        <Modal.Title>LOGIN</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={LoginSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="login-form">
              {/* Email Field */}
              <Field
                type="email"
                name="email"
                placeholder="Enter Email"
                className="form-control mb-2"
                autoComplete="off"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-danger mb-2"
              />

              {/* Password Field */}
              <Field
                type="password"
                name="password"
                placeholder="Enter Password"
                className="form-control mb-2"
                autoComplete="New-Password"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="text-danger mb-2"
              />

              <Button
                variant="primary"
                type="submit"
                className="w-100"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Logging in..." : "Login"}
              </Button>
            </Form>
          )}
        </Formik>
      </Modal.Body>
    </Modal>
  );
}

export default LoginModal;
