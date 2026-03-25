import React from "react";
import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import { ShopContext } from "../ShopContext";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import DeleteIcon from "@mui/icons-material/Delete";
import Stack from "@mui/material/Stack";

const parsePrice = (p) => {
  if (p == null) return 0;
  if (typeof p === "number") return p;
  const n = parseFloat(String(p).replace(/[^0-9.-]+/g, ""));
  return isNaN(n) ? 0 : n;
};

export default function CartDrawer({ open, onClose }) {
  const { cart = [], addToCart, removeFromCart, removeAllFromCart } = useContext(ShopContext);
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => {
    const price = parsePrice(item.price ?? item.priceRaw ?? item?.price);
    const amount = item.amount || 0;
    return sum + price * amount;
  }, 0);

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 360, p: 2, display: "flex", flexDirection: "column", height: "100%" }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography variant="h6">Cart</Typography>
          <IconButton onClick={onClose} aria-label="close drawer">
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ my: 1 }} />

        <Box sx={{ flex: 1, overflow: "auto" }}>
          <List>
            {cart.length === 0 && (
              <ListItem>
                <ListItemText primary="Cart is empty" />
              </ListItem>
            )}

            {cart.map((item) => {
              const price = parsePrice(item.price ?? item?.price);
              const amount = item.amount || 0;
              const itemTotal = (price * amount).toFixed(2);

              return (
                <ListItem key={item.id} sx={{ alignItems: "flex-start", display: "flex", gap: 1 }}>
                  <ListItemAvatar>
                    <Avatar
                      src={item.img || item.image}
                      variant="square"
                      sx={{ width: 64, height: 64, mr: 1, cursor: "pointer" }}
                      onClick={() => {
                        navigate(`/product/${item.id}`);
                        onClose();
                      }}
                    />
                  </ListItemAvatar>

                  <Box sx={{ flex: 1 }}>
                    <ListItemText
                      primary={item.itemName || item.title}
                      secondary={
                        <React.Fragment>
                          <Typography component="span" variant="body2" color="text.primary">
                            Qty: {amount}
                          </Typography>
                          <br />
                          <Typography component="span" variant="body2" color="text.primary">
                            Total: ${itemTotal}
                          </Typography>
                        </React.Fragment>
                      }
                    />

                    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => removeFromCart(item.id)}
                        disabled={amount === 0}
                      >
                        -
                      </Button>

                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => addToCart(item.id)}
                      >
                        +
                      </Button>

                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => removeAllFromCart && removeAllFromCart(item.id)}
                        aria-label={`remove ${item.itemName || item.title}`}
                        sx={{ ml: 1 }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Stack>
                  </Box>
                </ListItem>
              );
            })}
          </List>
        </Box>

        <Divider sx={{ my: 1 }} />

        <Box sx={{ mt: 1 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography variant="subtitle1">Subtotal</Typography>
            <Typography variant="subtitle1">${subtotal.toFixed(2)}</Typography>
          </Box>

          <Button fullWidth variant="contained" color="primary">
            Checkout
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}
