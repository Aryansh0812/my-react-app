import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { registerUserAction } from "../redux/action/auth.action";
import { useNavigate, Link } from "react-router-dom";
import {
  Container,
  Typography,
  Box,
  Stack,
  Alert,
} from "@mui/material";
import CommonTextField from "../../core/components/common/TextFields";
import CommonButton from "../../core/components/common/Button";
import PersonIcon from "@mui/icons-material/Person";

const initialState = {
  name: "",
  email: "",
  password: "",
  password2: "",
};

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState(initialState);

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const onSubmit = async (e) => {
  e.preventDefault();

  // Check if passwords match
  if (password !== password2) {
    alert("Passwords do not match");
    return;
  }

  // Create payload with only required fields
  const payload = { name, email, password };

  try {
    await dispatch(registerUserAction(payload)).unwrap();
    navigate("/dashboard");
  } catch (error) {
    console.error("Registration failed:", error);
  }
};


  const { name, email, password, password2 } = formData;

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Typography variant="h4" color="primary" gutterBottom>
        Sign Up
      </Typography>

      <Stack direction="row" alignItems="center" spacing={1} mb={2}>
        <PersonIcon />
        <Typography variant="body1">Create Your Account</Typography>
      </Stack>

      <Box component="form" onSubmit={onSubmit} noValidate>
        <CommonTextField
          fullWidth
          label="Name"
          name="name"
          value={name}
          onChange={onChange}
          required
          margin="normal"
        />
        <CommonTextField
          fullWidth
          label="Email Address"
          name="email"
          type="email"
          value={email}
          onChange={onChange}
          margin="normal"
        />
        <Typography variant="caption" color="text.secondary">
          This site uses Gravatar. Use a Gravatar email for a profile image.
        </Typography>

        <CommonTextField
          fullWidth
          label="Password"
          name="password"
          type="password"
          value={password}
          onChange={onChange}
          margin="normal"
          inputProps={{ minLength: 6 }}
        />
        <CommonTextField
          fullWidth
          label="Confirm Password"
          name="password2"
          type="password"
          value={password2}
          onChange={onChange}
          margin="normal"
          inputProps={{ minLength: 6 }}
        />

<CommonButton
  type="submit"
  variant="contained"
  color="primary"
  fullWidth
  label="Register"
  sx={{ width: '100%', mt: 3 }}
/>
      </Box>

      <Typography variant="body2" sx={{ mt: 2 }}>
        Already have an account?{" "}
        <Link to="/auth/login" style={{ color: "#1976d2", textDecoration: "none" }}>
          Sign In
        </Link>
      </Typography>
    </Container>
  );
};

export default Register;