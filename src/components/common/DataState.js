import React from "react";
import { Alert, Box, Button, CircularProgress } from "@mui/material";

// Shows a spinner or an error until the data is ready.
const DataState = ({ loading, error, onRetry, children }) => {
  if (loading) {
    return (
      <Box sx={{ textAlign: "center", py: 5 }}>
        <CircularProgress aria-label="Loading" />
      </Box>
    );
  }
  if (error) {
    return (
      <Alert
        severity="error"
        action={
          <Button color="inherit" size="small" onClick={onRetry}>
            Retry
          </Button>
        }
      >
        {error}
      </Alert>
    );
  }
  return children;
};

export default DataState;
