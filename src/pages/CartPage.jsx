
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Divider,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";
import useCart from "../hooks/useCart";

export default function CartPage() {
  const { cart, addToCart, removeFromCart, clearCart, totalAmount } = useCart();

  if (cart.length === 0) {
    return (
      <Box
        sx={{
          textAlign: "center",
          mt: 10,
          color: "text.secondary",
        }}
      >
        <Typography variant="h5" gutterBottom>
          🛒 Your Cart is Empty
        </Typography>
        <Typography variant="body1">
          Looks like you haven’t added anything yet.
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 4 },
        maxWidth: "700px",
        mx: "auto",
        bgcolor: "background.paper",
        borderRadius: 3,
        boxShadow: 3,
      }}
    >
      <Typography
        variant="h4"
        fontWeight={600}
        gutterBottom
        sx={{ textAlign: "center", mb: 3 }}
      >
        Your Cart
      </Typography>

      {cart.map((item) => (
        <Card
          key={item.id}
          sx={{
            mb: 2,
            borderRadius: 3,
            boxShadow: 1,
            transition: "0.2s",
            "&:hover": { boxShadow: 3 },
          }}
        >
          <CardContent
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                component="img"
                src={item.image || "https://via.placeholder.com/60?text=Item"}
                alt={item.name}
                sx={{
                  width: 60,
                  height: 60,
                  borderRadius: 2,
                  objectFit: "cover",
                }}
              />
              <Box>
                <Typography variant="subtitle1" fontWeight={600}>
                  {item.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  ₹{item.price} × {item.qty}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton
                color="error"
                size="small"
                onClick={() => removeFromCart(item.id)}
              >
                <RemoveIcon />
              </IconButton>

              <Typography variant="body1" fontWeight={600}>
                {item.qty}
              </Typography>

              <IconButton
                color="primary"
                size="small"
                onClick={() => addToCart(item)}
              >
                <AddIcon />
              </IconButton>

              <Typography
                variant="subtitle1"
                fontWeight={600}
                sx={{ ml: 2, minWidth: "70px", textAlign: "right" }}
              >
                ₹{item.price * item.qty}
              </Typography>

              <IconButton
                color="error"
                size="small"
                onClick={() => removeFromCart(item.id, item.qty)}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
          </CardContent>
        </Card>
      ))}

      <Divider sx={{ my: 2 }} />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h5" fontWeight={700}>
          Total:
        </Typography>
        <Typography variant="h5" color="primary" fontWeight={700}>
          ₹{totalAmount.toLocaleString()}
        </Typography>
      </Box>

      <Button
        fullWidth
        variant="contained"
        color="success"
        size="large"
        startIcon={<ShoppingCartCheckoutIcon />}
        sx={{
          borderRadius: 3,
          py: 1.2,
          textTransform: "none",
          fontSize: "1.1rem",
          fontWeight: 600,
        }}
        onClick={() => {
          clearCart();
          alert("✅ Order placed successfully!");
        }}
      >
        Place Order
      </Button>
    </Box>
  );
}
