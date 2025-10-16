import React from "react";
import { Container, Box, Typography } from "@mui/material";
import ProductsTable from "../components/ProductsTable";

export default function ProductsPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box
        sx={{
          mb: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h4" component="h1">
          Product Catalog
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Browse, filter and add to cart
        </Typography>
      </Box>

      <ProductsTable />
    </Container>
  );
}
