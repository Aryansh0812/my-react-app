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
import { createExperienceAction } from "../../redux/action/profile.action";

const emptyForm = {
  title: "",
  company: "",
  location: "",
  from: "",
  to: "",
  current: false,
  description: "",
};

const AddExperience = () => {
  const [formState, setFormState] = useState(emptyForm);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormState({
      ...formState,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    console.log("experience added", formState);
    try {
      await dispatch(createExperienceAction(formState)).unwrap();
      navigate("/dashboard");
    } catch (error) {
      console.error("Failed to add experience:", error);
    }
  };

  const { title, company, location, from, to, current, description } = formState;

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      <Typography variant="h4" color="primary" gutterBottom>
        Add An Experience
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        <i className="fas fa-code-branch" style={{ marginRight: 8 }}></i>
        Add any developer/programming positions that you have had in the past
      </Typography>
      <Typography variant="caption" color="text.secondary">
        * = required field
      </Typography>

      <Box component="form" onSubmit={onSubmit} sx={{ mt: 3 }}>
        <TextField
          fullWidth
          required
          label="* Job Title"
          name="title"
          value={title}
          onChange={onChange}
          margin="normal"
        />
        <TextField
          fullWidth
          required
          label="* Company"
          name="company"
          value={company}
          onChange={onChange}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Location"
          name="location"
          value={location}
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
          label="Current Job"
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
          label="Job Description"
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

export default AddExperience;