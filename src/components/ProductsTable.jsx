import { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import {
  Box,
  TextField,
  Select,
  MenuItem,
  CircularProgress,
  Typography,
} from "@mui/material";
import axios from "axios";
import useCart from "../hooks/useCart";
import { useNavigate } from "react-router-dom";
import usePersistentState from "../hooks/usePersistentState";

const API = "http://localhost:5000/api/products";

export default function ProductsTable() {
  const nav = useNavigate();
  const { addToCart, removeFromCart, getQty } = useCart();

  const [page, setPage] = useState(0);
  const [search, setSearch] = usePersistentState("search", "");
  const [category, setCategory] = usePersistentState("category", "all");
  const [sortModel, setSortModel] = usePersistentState("sort", [
    { field: "price", sort: "asc" },
  ]);

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState(["all"]);
  const [totalCount, setTotalCount] = useState(0);

  const pageSize = 20;

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {
          page: page + 1,
          limit: pageSize,
          search: search || undefined,
          category: category !== "all" ? category : undefined,
          sortField: sortModel[0]?.field,
          sortOrder: sortModel[0]?.sort,
        };

        const { data } = await axios.get(API, { params });
        const products = data?.products || [];

        setTotalCount(parseInt(data?.totalResults || "0", 10));

        setCategories((prevCats) => {
          const newCats = products
            .map(
              (p) =>
                p.main_category || p.category || p.mainCategory || p.Category
            )
            .filter(Boolean);
          const merged = Array.from(new Set(["all", ...prevCats, ...newCats]));
          return merged;
        });

        const formatted = products.map((p, i) => {
          let price = 0;

          if (p.mrp && typeof p.mrp === "object" && p.mrp.mrp != null)
            price = p.mrp.mrp;
          else if (typeof p.mrp === "number") price = p.mrp;
          else if (p.compare_price != null) price = p.compare_price;

          if (typeof price === "string") {
            const numeric = price.replace(/[^\d.]/g, "");
            price = parseFloat(numeric) || 0;
          }

          return {
            id: `${page}-${i}`,
            api_id: p.id,
            name: p.name || "Unnamed Product",
            category:
              p.main_category ||
              p.category ||
              p.mainCategory ||
              p.Category ||
              "Uncategorized",
            price,
            image:
              p.images?.front ||
              p.gs1_images?.front ||
              "https://via.placeholder.com/80?text=No+Image",
          };
        });

        const filtered =
          category === "all"
            ? formatted
            : formatted.filter((p) => p.category === category);

        setRows(filtered);
      } catch {
        setRows([]);
        setTotalCount(0);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [page, search, category, sortModel]);

  const columns = [
    {
      field: "image",
      headerName: "Image",
      width: 100,
      renderCell: (params) => (
        <img
          src={params.value}
          alt="product"
          style={{
            width: 60,
            height: 60,
            objectFit: "cover",
            borderRadius: 8,
            border: "1px solid #ccc",
          }}
          onError={(e) =>
            (e.target.src = "https://via.placeholder.com/80?text=No+Image")
          }
        />
      ),
    },
    { field: "name", headerName: "Name", flex: 1 },
    { field: "category", headerName: "Category", width: 200 },
    {
      field: "price",
      headerName: "Price (₹)",
      width: 120,
      valueFormatter: (params) => {
        const price = params;
        return `₹${price.toLocaleString()}`;
      },
    },
    {
      field: "details",
      headerName: "Details",
      width: 120,
      renderCell: (params) => (
        <button
          style={{
            background: "#1976d2",
            color: "#fff",
            border: "none",
            padding: "6px 10px",
            borderRadius: 4,
            cursor: "pointer",
          }}
          onClick={() =>
            nav(`/product/${params.row.id}`, {
              state: { api_id: params.row.api_id },
            })
          }
        >
          View
        </button>
      ),
    },
    {
      field: "addToCart",
      headerName: "Cart",
      width: 180,
      renderCell: (params) => {
        const qty = getQty(params.row.id);

        return qty > 0 ? (
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              style={{
                background: "#ef5350",
                color: "white",
                border: "none",
                padding: "4px 8px",
                borderRadius: 4,
                cursor: "pointer",
                fontSize: 16,
              }}
              onClick={() => removeFromCart(params.row.id)}
            >
              −
            </button>
            <span style={{ fontWeight: 600 }}>{qty}</span>
            <button
              style={{
                background: "#43a047",
                color: "white",
                border: "none",
                padding: "4px 8px",
                borderRadius: 4,
                cursor: "pointer",
                fontSize: 16,
              }}
              onClick={() =>
                addToCart({
                  id: params.row.id,
                  name: params.row.name,
                  price: params.row.price,
                })
              }
            >
              +
            </button>
          </div>
        ) : (
          <button
            style={{
              background: "#43a047",
              color: "#fff",
              border: "none",
              padding: "6px 10px",
              borderRadius: 4,
              cursor: "pointer",
            }}
            onClick={() =>
              addToCart({
                id: params.row.id,
                name: params.row.name,
                price: params.row.price,
              })
            }
          >
            Add to Cart
          </button>
        );
      },
    },
  ];

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          gap: 2,
          mb: 2,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <TextField
          label="Search product"
          value={search}
          onChange={(e) => {
            setPage(0);
            setSearch(e.target.value);
          }}
          size="small"
        />
        <Select
          value={category}
          onChange={(e) => {
            setPage(0);
            setCategory(e.target.value);
          }}
          size="small"
        >
          {categories.map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </Select>
      </Box>

      {loading ? (
        <Box
          sx={{
            height: 600,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <CircularProgress />
        </Box>
      ) : rows.length === 0 ? (
        <Typography textAlign="center" mt={4}>
          No products found.
        </Typography>
      ) : (
        <div style={{ height: 600 }}>
          <DataGrid
            rows={rows}
            columns={columns}
            pagination
            paginationMode="server"
            rowCount={totalCount}
            pageSize={pageSize}
            page={page}
            onPageChange={(newPage) => setPage(newPage)}
            sortModel={sortModel}
            onSortModelChange={(m) => m.length && setSortModel(m)}
            rowsPerPageOptions={[20]}
          />
        </div>
      )}
    </Box>
  );
}
