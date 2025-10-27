import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCurrentProfileAction } from "../../profiles/redux/action/profile.action";
import { Link } from "react-router-dom";
import DashboardAction from "./DashboardAction";
import ExpDetails from "./ExpDetails";
import EduDetails from "./EduDetails";

// Material UI components
import {
  Container,
  Typography,
  Button,
  Box,
  Stack,
  Paper,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import DeleteIcon from "@mui/icons-material/Delete";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { profile, error } = useSelector((state) => state.profile);

  useEffect(() => {
    dispatch(getCurrentProfileAction());
  }, []);

  const createProfile = (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Typography variant="h4" color="primary" gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        You have not created a profile yet.
      </Typography>
      <Button
        variant="contained"
        color="primary"
        component={Link}
        to="/profile/create-profile"
      >
        Create Profile
      </Button>
    </Container>
  );

  const renderDashboard = (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      <Typography variant="h4" color="primary" gutterBottom>
        Dashboard
      </Typography>

      <Stack direction="row" alignItems="center" spacing={1} mb={2}>
        <PersonIcon />
        <Typography variant="h6">Welcome John Doe</Typography>
      </Stack>

      <DashboardAction />
      <ExpDetails />

      <Typography variant="h6" sx={{ mt: 4, mb: 2 }}>
        Education Credentials
      </Typography>
      <EduDetails />

      <Box sx={{ mt: 4 }}>
        <Button
          variant="contained"
          color="error"
          startIcon={<DeleteIcon />}
        >
          Delete My Account
        </Button>
      </Box>
    </Container>
  );

  return <>{profile == null ? createProfile : renderDashboard}</>;
};

export default Dashboard;