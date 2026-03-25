import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../ShopContext";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

//export const ProductCard = ({ id, img, itemName, price }) => {
export const ProductCard = ({ id, img, itemName, price }) => {
  const { cart = [], addToCart, removeFromCart } = useContext(ShopContext);
  const navigate = useNavigate();

  // חיפוש המוצר בעגלה
  const cartItem = cart.find((item) => item.id === id);
  const amount = cartItem ? cartItem.amount : 0;

  return (
    <div className="product-card" onClick={() => navigate(`/product/${id}`)}>
      <div className="product-image">
        <img src={img} alt={itemName} />
      </div>

      <div className="product-info">
        <h5>{itemName}</h5>
        <h6>{price}</h6>

        <div className="counter">
          <Stack direction="row" spacing={1} alignItems="center">
            <Button
              size="small"
              variant="outlined"
              onClick={(e) => {
                e.stopPropagation();
                removeFromCart(id);
              }}
              disabled={amount === 0}
            >
              -
            </Button>

            <span className="counter-amount">{amount}</span>

            <Button
              size="small"
              variant="contained"
              onClick={(e) => {
                e.stopPropagation();
                addToCart(id);
              }}
            >
              +
            </Button>
          </Stack>
        </div>
      </div>
    </div>
  );
};
