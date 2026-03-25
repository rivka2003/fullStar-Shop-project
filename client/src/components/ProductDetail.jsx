import { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShopContext } from "../ShopContext";
import { Card, CardMedia, CardContent, Typography, Button, Box, Rating } from "@mui/material";

export const ProductDetail = () => {
  const { productId } = useParams();
  const { allProducts: products, addToCart } = useContext(ShopContext);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const foundProduct = products.find((p) => p.id === productId);
    setProduct(foundProduct);
  }, [productId, products]);

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        padding: 2,
        backgroundColor: '#f5f5f5',
      }}
    >
      <Card
        sx={{
          maxWidth: '90vw',
          width: '100%',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          boxShadow: 3,
        }}
      >
        <CardMedia
          component="img"
          sx={{
            width: { xs: '100%', md: '50%' },
            height: { xs: '300px', md: 'auto' },
            objectFit: 'contain',
          }}
          image={product.image}
          alt={product.title}
        />
        <CardContent
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 3,
          }}
        >
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              {product.title}
            </Typography>
            <Typography variant="h5" color="primary" gutterBottom>
              ${product.price}
            </Typography>
            <Typography variant="body1" paragraph>
              {product.description}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Category: {product.category}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
              <Rating value={product.rating?.rate || 0} readOnly precision={0.1} />
              <Typography variant="body2" sx={{ ml: 1 }}>
                ({product.rating?.count || 0} reviews)
              </Typography>
            </Box>
          </Box>
          <Box sx={{ mt: 3 }}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={() => addToCart(product.id)}
              sx={{ mr: 2 }}
            >
              Add to Cart
            </Button>
            <Button component={Link} to="/" variant="outlined" size="large">
              Back to Home
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};
