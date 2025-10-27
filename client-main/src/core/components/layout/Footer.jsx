import React from "react";
import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "grey.900",
        color: "grey.300",
        py: 4,
        px: 2,
        mt: "auto",
        textAlign: "center",
      }}
    >
      <Typography variant="body2" sx={{ mb: 2 }}>
        &copy; {new Date().getFullYear()} DevConnector. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
