import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  MenuItem,
  Stack,
  Divider,
} from "@mui/material";
import { useMatch, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createProfileAction } from "../../redux/action/profile.action";
import CommonTextField from "../../../core/components/common/TextFields";
import CommonButton from "../../../core/components/common/Button";

const emptyForm = {
  company: "",
  website: "",
  location: "",
  status: "",
  skills: "",
  bio: "",
  githubusername: "",
  youtube: "",
  twitter: "",
  facebook: "",
  linkedin: "",
  instagram: "",
};

const statusOptions = [
  "Developer",
  "Junior Developer",
  "Senior Developer",
  "Manager",
  "Student or Learning",
  "Instructor",
  "Intern",
  "Other",
];

const CreateProfile = () => {
  const isCreate = Boolean(useMatch("profile/createprofile"));
  const [formState, setFormState] = useState(emptyForm);
  const [displaySocialInputs, toggleSocialInputs] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(createProfileAction(formState)).unwrap();
      navigate("/dashboard");
    } catch (error) {
      console.error("Profile creation failed:", error);
    }
  };

  const {
    company,
    website,
    location,
    status,
    skills,
    bio,
    githubusername,
    youtube,
    twitter,
    facebook,
    linkedin,
    instagram,
  } = formState;

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      <Typography variant="h4" color="primary" gutterBottom>
        {isCreate ? "Create Your Profile" : "Edit Your Profile"}
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Let’s get some information to make your profile stand out
      </Typography>
      <Typography variant="caption" color="text.secondary">
        * = required field
      </Typography>

      <Box component="form" onSubmit={onSubmit} sx={{ mt: 3 }}>
        <CommonTextField
          select
          fullWidth
          label="* Select Professional Status"
          name="status"
          value={status}
          onChange={onChange}
          margin="normal"
        >
          {statusOptions.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </CommonTextField>
        <CommonTextField
          fullWidth
          label="Company"
          name="company"
          value={company}
          onChange={onChange}
          helperText="Could be your own company or one you work for"
          margin="normal"
        />
        <CommonTextField
          fullWidth
          label="Website"
          name="website"
          value={website}
          onChange={onChange}
          helperText="Could be your own or a company website"
          margin="normal"
        />
        <CommonTextField
          fullWidth
          label="Location"
          name="location"
          value={location}
          onChange={onChange}
          helperText="City & state suggested (e.g. Boston, MA)"
          margin="normal"
        />
        <CommonTextField
          fullWidth
          label="* Skills"
          name="skills"
          value={skills}
          onChange={onChange}
          helperText="Use comma separated values (e.g. HTML,CSS,JavaScript)"
          margin="normal"
        />
        <CommonTextField
          fullWidth
          label="Github Username"
          name="githubusername"
          value={githubusername}
          onChange={onChange}
          helperText="Include your username to show latest repos"
          margin="normal"
        />
        <CommonTextField
          fullWidth
          label="Bio"
          name="bio"
          value={bio}
          onChange={onChange}
          multiline
          rows={4}
          helperText="Tell us a little about yourself"
          margin="normal"
        />

        <Box sx={{ mt: 3 }}>
          <Stack direction="row" alignItems="center" spacing={2} sx={{ mt: 3 }}>
            <CommonButton
              variant="outlined"
              size="large"
              onClick={() => toggleSocialInputs(!displaySocialInputs)}
              sx={{ py: 1.5, fontSize: "1rem" }}
            >
              {displaySocialInputs
                ? "Hide Social Details"
                : "Add Social Network Links"}
            </CommonButton>

            <Typography variant="body2" color="text.secondary">
              Optional
            </Typography>
          </Stack>
        </Box>

        {displaySocialInputs && (
          <Box sx={{ mt: 2 }}>
            <CommonTextField
              fullWidth
              label="Twitter URL"
              name="twitter"
              value={twitter}
              onChange={onChange}
              margin="normal"
            />
            <CommonTextField
              fullWidth
              label="Facebook URL"
              name="facebook"
              value={facebook}
              onChange={onChange}
              margin="normal"
            />
            <CommonTextField
              fullWidth
              label="YouTube URL"
              name="youtube"
              value={youtube}
              onChange={onChange}
              margin="normal"
            />
            <CommonTextField
              fullWidth
              label="LinkedIn URL"
              name="linkedin"
              value={linkedin}
              onChange={onChange}
              margin="normal"
            />
            <CommonTextField
              fullWidth
              label="Instagram URL"
              name="instagram"
              value={instagram}
              onChange={onChange}
              margin="normal"
            />
          </Box>
        )}

        <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
          <CommonButton
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            label="Submit"
            fullWidth
            sx={{ py: 1.5, fontSize: "1rem" }}
          ></CommonButton>

          <CommonButton
            variant="outlined"
            color="secondary"
            size="large"
            fullWidth
            label="Go Back"
            onClick={() => navigate("/dashboard")}
            sx={{ py: 1.5, fontSize: "1rem", mt: 2 }}
          ></CommonButton>
        </Stack>
      </Box>
    </Container>
  );
};

export default CreateProfile;
