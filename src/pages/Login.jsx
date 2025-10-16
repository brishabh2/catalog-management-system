import { useState } from "react";
import { Box, TextField, Button, Typography, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../utils/auth";
import { useDispatch } from "react-redux";
import { login } from "../redux/authSlice.js";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    const result = loginUser(email, password);

    if (result.success) {
      dispatch(login(result.user));
      nav("/");
    } else {
      setError(result.message);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleLogin}
      sx={{
        maxWidth: 400,
        mx: "auto",
        mt: 10,
        p: 3,
        border: "1px solid #ddd",
        borderRadius: 2,
        boxShadow: 2,
      }}
    >
      <Typography variant="h5" textAlign="center" mb={3}>
        Login
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <TextField
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        fullWidth
        sx={{ mb: 2 }}
      />
      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
        sx={{ mb: 3 }}
      />
      <Button type="submit" variant="contained" color="primary" fullWidth>
        Login
      </Button>

      <Typography
        variant="body2"
        color="text.secondary"
        textAlign="center"
        mt={2}
      >
        Test with:
        <br />
        user1@example.com / password1
        <br />
        user2@example.com / password2
      </Typography>
    </Box>
  );
}
