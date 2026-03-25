import React, { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

export const ProductModal = ({ open, onClose, onSubmit, initialData = {} }) => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (open) {
      setTitle(initialData?.title ?? "");
      setPrice(initialData?.price ?? 0);
      setCategory(initialData?.category ?? "");
      setDescription(initialData?.description ?? "");
      setImage(initialData?.image ?? "");
    }
  }, [initialData, open]);

  const handleSubmit = () => {
    const payload = {
      title,
      price: typeof price === "string" ? parseFloat(price) : price,
      category,
      description,
      image,
    };
    onSubmit(payload);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {initialData && (initialData.id || initialData._id) ? "Edit Product" : "Add Product"}
      </DialogTitle>
      <DialogContent>
        <TextField 
          id="field-title" name="title" fullWidth margin="dense" label="Title" 
          value={title} onChange={(e) => setTitle(e.target.value)} 
        />
        <TextField
          id="field-price" name="price" fullWidth margin="dense" label="Price" type="number"
          value={price} onChange={(e) => setPrice(e.target.value)}
        />
        <TextField 
          id="field-category" name="category" fullWidth margin="dense" label="Category" 
          value={category} onChange={(e) => setCategory(e.target.value)} 
        />
        <TextField
          id="field-image" name="image" fullWidth margin="dense" label="Image URL"
          value={image} onChange={(e) => setImage(e.target.value)}
        />
        <TextField
          id="field-description" name="description" fullWidth margin="dense" label="Description" 
          multiline minRows={3} value={description} onChange={(e) => setDescription(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit} color="primary">
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductModal;