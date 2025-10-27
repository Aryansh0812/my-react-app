import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Checkbox,
  FormControlLabel,
  Stack,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createEducationAction } from "../../redux/action/profile.action";

const emptyForm = {
  school: "",
  degree: "",
  fieldofstudy: "",
  from: "",
  to: "",
  current: false,
  description: "",
};

const AddEducation = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formState, setFormState] = useState(emptyForm);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormState({
      ...formState,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(createEducationAction(formState)).unwrap();
      navigate("/dashboard");
    } catch (error) {
      console.error("Failed to add education:", error);
    }
  };

  const { school, degree, fieldofstudy, from, to, current, description } = formState;

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      <Typography variant="h4" color="primary" gutterBottom>
        Add Your Education
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        <i className="fas fa-graduation-cap" style={{ marginRight: 8 }}></i>
        Add any school, bootcamp, etc that you have attended
      </Typography>
      <Typography variant="caption" color="text.secondary">
        * = required field
      </Typography>

      <Box component="form" onSubmit={onSubmit} sx={{ mt: 3 }}>
        <TextField
          fullWidth
          required
          label="* School or Bootcamp"
          name="school"
          value={school}
          onChange={onChange}
          margin="normal"
        />
        <TextField
          fullWidth
          required
          label="* Degree or Certificate"
          name="degree"
          value={degree}
          onChange={onChange}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Field of Study"
          name="fieldofstudy"
          value={fieldofstudy}
          onChange={onChange}
          margin="normal"
        />
        <TextField
          fullWidth
          type="date"
          label="From Date"
          name="from"
          value={from}
          onChange={onChange}
          margin="normal"
          InputLabelProps={{ shrink: true }}
        />
        <FormControlLabel
          control={
            <Checkbox
              name="current"
              checked={current}
              onChange={onChange}
            />
          }
          label="Current School or Bootcamp"
          sx={{ mt: 2 }}
        />
        <TextField
          fullWidth
          type="date"
          label="To Date"
          name="to"
          value={to}
          onChange={onChange}
          disabled={current}
          margin="normal"
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          fullWidth
          multiline
          rows={4}
          label="Program Description"
          name="description"
          value={description}
          onChange={onChange}
          margin="normal"
        />

        <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
          <Button type="submit" variant="contained" color="primary">
            Submit
          </Button>
          <Button
            variant="outlined"
            color="secondary"
            onClick={() => navigate("/dashboard")}
          >
            Go Back
          </Button>
        </Stack>
      </Box>
    </Container>
  );
};

export default AddEducation;