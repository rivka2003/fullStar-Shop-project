import React, { useContext, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { ShopContext } from "../ShopContext";
import ProductModal from "./ProductModal";
import { useNavigate } from "react-router-dom";

const AdminTable = ({ products, onEdit, onDelete }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Image</TableCell>
            <TableCell>Title</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Description</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((p) => (
            <TableRow key={p.id} hover>
              <TableCell>{p.id}</TableCell>
              <TableCell>
                <Avatar variant="square" src={p.image} alt={p.title} />
              </TableCell>
              <TableCell>{p.title}</TableCell>
              <TableCell>{p.category}</TableCell>
              <TableCell>{p.price}</TableCell>
              <TableCell style={{ maxWidth: 280, overflow: "hidden", textOverflow: "ellipsis" }}>
                {p.description}
              </TableCell>
              <TableCell align="right">
                <IconButton onClick={() => onEdit(p)} aria-label="edit">
                  <EditIcon />
                </IconButton>
                <IconButton onClick={() => onDelete(p)} aria-label="delete">
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export const AdminPage = () => {
  // const { allProducts: products = [], setProducts, reloadProducts } = useContext(ShopContext);
  const { allProducts: products = [], setProducts, reloadProducts } = useContext(ShopContext);
  const [modalOpen, setModalOpen] = useState(false);
  const [mode, setMode] = useState("create");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const navigate = useNavigate();

  const API_BASE = import.meta.env.VITE_API_BASE || "/api";

  const handleAdd = () => {
    setSelectedProduct(null);
    setMode("create");
    setModalOpen(true);
  };

  const handleEdit = (p) => {
    setSelectedProduct(p);
    setMode("edit");
    setModalOpen(true);
  };

  const handleDelete = async (p) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    const idToUse = p.id;
    console.log("Attempting to delete product with ID:", idToUse);
    
    try {
      const response = await fetch(`${API_BASE}/products/${idToUse}`, { 
        method: "DELETE" 
      });
      
      if (response.ok) {
        console.log("Delete successful in API");
        // Refresh products from server so UI and categories stay in sync
        try {
          await reloadProducts();
        } catch (err) {
          const updatedList = products.filter(item => (item._id ?? item.id) !== idToUse);
          setProducts(updatedList);
        }
      } else {
        console.error("Delete failed with status:", response.status);
      }
    } catch (err) {
      console.error("Network error during delete:", err);
    }
  };

  const handleSubmit = async (payload) => {
    console.log(`Submitting in ${mode} mode.`, payload);
    
    try {
      let response;
      const idToUse = selectedProduct?.id;
      payload.price = Number(payload.price);

      if (mode === "create") {
        response = await fetch(`${API_BASE}/products`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        response = await fetch(`${API_BASE}/products/${idToUse}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      if (response.ok) {
        const result = await response.json();
        console.log("Success:", result);
        // After create/update, reload the products from server so IDs, categories
        // and derived lists are consistent (this updates react-query cache)
        try {
          await reloadProducts();
        } catch (err) {
          // fallback: update local list so the UI reflects the change immediately
          if (mode === "create") {
            const newId = result.id ?? result._id;
            const normalized = { ...payload, ...result, id: newId ? String(newId) : undefined };
            setProducts((prev) => [...(prev || []), normalized]);
          } else {
            const updatedList = (products || []).map((item) =>
              (item._id ?? item.id) === idToUse ? { ...item, ...payload } : item,
            );
            setProducts(updatedList);
          }
        }

        setModalOpen(false);
      } else {
        console.error("Server returned error:", response.status);
      }
    } catch (err) {
      console.error("Submit failed:", err);
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <Stack direction="row" spacing={2} alignItems="center" justifyContent="flex-start" style={{ marginBottom: 12 }}>
        <IconButton aria-label="back" onClick={() => navigate('/')} size="small">
          <ArrowBackIcon />
        </IconButton>
        <h2 style={{ margin: 0 }}>Home Page</h2>
        <Button variant="contained" color="primary" onClick={handleAdd} style={{ marginLeft: "auto" }}>
          + Add Product
        </Button>
      </Stack>

      <AdminTable products={products} onEdit={handleEdit} onDelete={handleDelete} />

      <ProductModal 
        open={modalOpen} 
        onClose={() => setModalOpen(false)} 
        onSubmit={handleSubmit} 
        initialData={selectedProduct} 
      />
    </div>
  );
};

export default AdminPage;
