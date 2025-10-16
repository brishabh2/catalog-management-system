import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/api/products", async (req, res) => {
  const { page = 1, limit = 20, category, search } = req.query;

  try {
    const response = await axios.get(
      `https://catalog-management-system-dev-ak3ogf6zea-uc.a.run.app/cms/products?page=${page}&limit=${limit}`
    );

    let products = response.data.products || [];

    if (category) {
      products = products.filter(
        (p) => p.main_category?.toLowerCase() === category.toLowerCase()
      );
    }

    if (search) {
      products = products.filter((p) =>
        p.name?.toLowerCase().includes(search.toLowerCase())
      );
    }

    res.json({
      ...response.data,
      products,
      totalResults: products.length,
    });
  } catch (err) {
    console.error("Proxy error:", err.message);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

app.get("/api/products/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const response = await axios.get(
      `https://catalogmanagement-system-dev-ak3ogf6zea-uc.a.run.app/cms/products/${id}`
    );
    res.json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to fetch product details" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Proxy server running on port ${PORT}`));
