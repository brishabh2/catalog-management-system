import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { Box, Typography, CircularProgress } from "@mui/material";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/products";
export default function ProductDetails() {
  const { id } = useParams();
  const { state } = useLocation();
  const apiId = state?.api_id;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchProduct() {
      setLoading(true);
      try {
        const res = await axios.get(`${API_BASE}/${apiId}`);
        const data = res.data;

        const productData = data.product || data;
        if (!cancelled) setProduct(productData);
      } catch (err) {
        console.error("Error fetching product details:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchProduct();
    return () => (cancelled = true);
  }, [id]);

  if (loading)
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );

  if (!product)
    return (
      <Typography textAlign="center" mt={4}>
        No product found.
      </Typography>
    );

  const price =
    product.mrp && product.mrp.mrp != null
      ? product.mrp.mrp
      : product.compare_price != null
      ? product.compare_price
      : 0;

  const image =
    product.images?.front ||
    product.gs1_images?.front ||
    "https://via.placeholder.com/300?text=No+Image";

  return (
    <Box mt={4}>
      <Typography variant="h4" mb={2}>
        {product.name || "Unnamed Product"}
      </Typography>
      <img
        src={image}
        alt={product.name}
        style={{
          width: 300,
          height: 300,
          objectFit: "contain",
          marginBottom: 16,
        }}
      />
      <Typography mb={1}>Price: ₹{price}</Typography>
      <Typography mb={1}>
        Category: {product.main_category || "Uncategorized"}
      </Typography>
      <Typography>
        {product.description || "No description available."}
      </Typography>
    </Box>
  );
}
