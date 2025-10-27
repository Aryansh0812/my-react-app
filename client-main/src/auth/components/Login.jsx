import React, { useState } from "react";
import { Container, Box, Typography, Stack, Link, Alert } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUserAction } from "../redux/action/auth.action";
import { useEffect } from "react";

import LoginIcon from "@mui/icons-material/Login";
import { Link as RouterLink } from "react-router-dom";
import CommonTextField from "../../core/components/common/TextFields";
import CommonButton from "../../core/components/common/Button";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState(""); // optional alert message
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated, error: authError } = useSelector(
    (state) => state.auth
  );
  const { email, password } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Invalid credentials");
    } else {
      setError("");
      dispatch(loginUserAction({ email, password }));
    }
  };
  useEffect(() => {
  if (isAuthenticated) {
    navigate("/dashboard"); // or "/dashboard", "/developers", etc.
  }
}, [isAuthenticated, navigate]);

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Header */}
      <Box textAlign="center" mb={4}>
        <Typography variant="h3" color="primary" fontWeight={700} gutterBottom>
          Sign In
        </Typography>
        <Typography variant="h6" color="text.secondary">
          <LoginIcon sx={{ verticalAlign: "middle", mr: 1 }} />
          Sign into Your Account
        </Typography>
      </Box>

      {/* Form */}
      <Box component="form" onSubmit={onSubmit}>
        <Stack spacing={3}>
          <CommonTextField
            label="Email Address"
            name="email"
            type="email"
            value={email}
            onChange={onChange}
            required
            fullWidth
          />
          <CommonTextField
            label="Password"
            name="password"
            type="password"
            value={password}
            onChange={onChange}
            required
            fullWidth
          />
          <CommonButton
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            label="Login"
            sx={{ width: "100%", mt: 3 }}
          />
        </Stack>
      </Box>

      {/* Footer */}
      <Typography variant="body1" align="center" sx={{ mt: 3 }}>
        Don’t have an account?{" "}
        <Link
          component={RouterLink}
          to="/auth/register"
          underline="hover"
          color="primary"
          fontWeight={600}
        >
          Sign Up
        </Link>
      </Typography>
    </Container>
  );
};

export default Login;
