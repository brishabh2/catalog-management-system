import { AppBar, Toolbar, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";

export default function Header() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  return (
    <AppBar position="static">
      <Toolbar sx={{ gap: 2 }}>
        <Button color="inherit" component={Link} to="/">
          Products
        </Button>
        <Button color="inherit" component={Link} to="/cart">
          Cart
        </Button>
        {user ? (
          <Button color="inherit" onClick={() => dispatch(logout())}>
            Logout ({user.name})
          </Button>
        ) : (
          <Button color="inherit" component={Link} to="/login">
            Login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}
