import { SortSection } from "./SortSection";
import CartDrawer from "./CartDrawer";
import IconButton from "@mui/material/IconButton";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Badge from "@mui/material/Badge";
import { useContext } from "react";
import { ShopContext } from "../ShopContext";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

export const NavSection = () => {
  const { cart = [], isCartOpen, setIsCartOpen } = useContext(ShopContext);
  const navigate = useNavigate();

  const totalItems = cart.reduce((s, i) => s + (i.amount || 0), 0);

  return (
    <nav className="navbar-main">
      <div className="navbar-left">
        <Button size="small" variant="outlined" onClick={() => navigate('/admin')}>Admin</Button>
      </div>

      {/* <div className="navbar-center">
        <h1 style={{ margin: 0 }}>Shop</h1>
      </div> */}

      <div className="navbar-right">
        <SortSection />
        <IconButton aria-label="open cart" onClick={() => setIsCartOpen(true)}>
          <Badge badgeContent={totalItems} color="primary">
            <ShoppingCartIcon />
          </Badge>
        </IconButton>
      </div>

      <CartDrawer open={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </nav>
  );
};
