import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import CartContext from '../context/CartContext';
import UserContext from '../context/UserContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const { addToCart, cartItems } = useContext(CartContext);
  const { currentUser } = useContext(UserContext);

  const BASE_URL = `http://localhost:8181/recipes/${id}`;

  useEffect(() => {
    axios.get(BASE_URL)
      .then(res => setProduct(res.data))
      .catch(err => console.error(`Error fetching product details: ${err}`));
  }, [id]);

  if (!product) {
    return <div className="container mt-4">Loading product details...</div>;
  }

  const instructionsToShow = showAll ? product.instructions : product.instructions.slice(0, 4);
  const isAdmin = currentUser?.role === 'admin';
  const isMaxQty = cartItems.find(item => item.id === product.id)?.quantity >= 5;

  return (
    <div style={{ backgroundColor: '#f1f3f5', minHeight: '100vh', paddingTop: '2rem' }}>
      <div className="container">
        <div
          className="p-4 rounded bg-light shadow"
          style={{
            backgroundColor: '#e2e6ea',
            width: '80%',
            margin: '0 auto',
            boxShadow: '0 0 20px rgba(0, 0, 0, 0.3)'
          }}
        >
          <button
            className="btn mb-4 text-dark"
            onClick={() => navigate('/products')}
            style={{ backgroundColor: '#ecedf0ff' }}
          >
            ← Back
          </button>

          <div className="row">
            {/* Left: Image Section */}
            <div className="col-md-4 d-flex align-items-center">
              <img
                src={product.image}
                alt={product.name}
                className="img-fluid rounded"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Right: Details Section */}
            <div className="col-md-8">
              <h3 className="mb-3">{product.name}</h3>
              <p><strong>Cuisine:</strong> {product.cuisine}</p>
              <p><strong>Price:</strong> <span className='text-danger fw-bold'>₹{product.price}</span></p>
              <div>
                <strong>Instructions:</strong>
                <ul>
                  {instructionsToShow.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ul>
                {product.instructions.length > 4 && (
                  <button
                    className="btn btn-link p-0 ms-auto d-block"
                    onClick={() => setShowAll(!showAll)}
                  >
                    {showAll ? 'Show Less' : 'Read More'}
                  </button>
                )}
              </div>
              <button
                className="btn btn-primary mt-3"
                onClick={() => addToCart(product)}
                disabled={!isAdmin || isMaxQty}
                title={!isAdmin ? 'Only admin can add to cart' : isMaxQty ? 'Max quantity reached' : ''}
              >
                <i className="bi bi-cart-plus me-2"></i>Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
