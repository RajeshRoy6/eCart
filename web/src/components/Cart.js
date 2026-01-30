import React, { useContext, useState } from 'react';
import CartContext from '../context/CartContext';
import UserContext from '../context/UserContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);
  const { currentUser } = useContext(UserContext);
  const isAdmin = currentUser?.role === 'admin';

  const [tempQuantities, setTempQuantities] = useState(
    cartItems.reduce((acc, item) => {
      acc[item.id] = item.quantity;
      return acc;
    }, {})
  );

  const handleTempChange = (id, value) => {
    const qty = parseInt(value);
    if (qty >= 1 && qty <= 5) {
      setTempQuantities(prev => ({ ...prev, [id]: qty }));
    }
  };

  const handleBlur = (id) => {
    const newQty = tempQuantities[id];
    if (newQty >= 1 && newQty <= 5) {
      updateQuantity(id, newQty);
    }
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container py-4 col-10">
      <div className="d-flex justify-content-between align-items-center">
        <h2 className="fw-bold">Your Cart</h2>
        <h5 className="text-success">
          <strong>Total: ₹ {totalPrice.toFixed(2)}</strong>
        </h5>
      </div>
      <p className="text-muted mb-4">{cartItems.length} Product's in your cart</p>

      {cartItems.length === 0 ? (
        <div className="alert alert-info text-center">Your cart is empty.</div>
      ) : (
        <>
          <div className="border rounded-4 p-3 bg-light">
            {cartItems.map(item => (
              <div
                key={item.id}
                className="d-flex flex-column flex-md-row align-items-center justify-content-between border-bottom py-3"
              >
                <div className="me-3 mb-3 mb-md-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: '100px',
                      height: '100px',
                      objectFit: 'cover',
                      borderRadius: '8px'
                    }}
                  />
                </div>

                <div className="flex-grow-1 w-100">
                  <h5 className="mb-1">{item.name}</h5>
                  <p className="mb-1"><strong>Cuisine:</strong> {item.cuisine}</p>
                  <p className="mb-1"><strong>Price:</strong> ₹{item.price.toFixed(2)} / item</p>
                </div>
                <div className="text-end">
                  <p className="mb-4"><strong>₹ {(item.price * item.quantity).toFixed(2)}</strong></p>
                  <div className="d-flex align-items-center gap-2 justify-content-end">
                    <select
                      className="form-select form-select-sm w-auto"
                      value={tempQuantities[item.id]}
                      onChange={(e) => {
                        const value = e.target.value;
                        handleTempChange(item.id, value);
                        updateQuantity(item.id, parseInt(value));
                      }}
                      disabled={!isAdmin}
                      title={!isAdmin ? "Only admin can update quantity" : ""}
                    >
                      {[1, 2, 3, 4, 5].map(q => (
                        <option key={q} value={q}>{q}</option>
                      ))}
                    </select>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => removeFromCart(item.id)}
                      disabled={!isAdmin}
                      title={!isAdmin ? "Only admin can remove items" : ""}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-end mt-4">
            <button className="btn btn-success px-4" disabled={!isAdmin}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
