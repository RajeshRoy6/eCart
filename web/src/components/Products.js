import { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import CartContext from '../context/CartContext';
import UserContext from '../context/UserContext';
import './ProductsApiCardView.css';
import { FiSearch } from 'react-icons/fi';

const BASE_URL = 'http://localhost:8181/recipes';

const Products = () => {
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const { addToCart, cartItems } = useContext(CartContext);
  const { currentUser } = useContext(UserContext);

  useEffect(() => {
    axios.get(BASE_URL)
      .then(res => setData(res.data))
      .catch(error => console.error(`Error fetching local data ${error}`));
  }, []);

  const filteredData = data.filter(product =>
    product.name.toLowerCase().startsWith(searchTerm.toLowerCase())
  );

  return (
    <div style={{ backgroundColor: '#f1f3f5', minHeight: '100vh', paddingTop: '2rem' }}>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-3 px-3">
          <h4 className="mb-0 ms-5">Product List</h4>
          <div className="input-group w-25 me-5">
            <input
              type="text"
              className="form-control"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="input-group-text bg-white">
              <FiSearch />
            </span>
          </div>
        </div>

        <div className="mx-auto" style={{ width: '90%', minHeight: '100vh' }}>
          <div className="row">
            {filteredData.map((product) => (
              <div className="col-md-4 mb-4" key={product.id}>
                <div className="card h-100 product-card shadow">
                  <img src={product.image} className="card-img-top fixed-img" alt={product.name} />
                  <div className="card-body">
                    <p className="card-text">ID: {product.id}</p>
                    <h5 className="card-title two-line-title">{product.name}</h5>
                  </div>
                  <p className="card-text mx-3 mt-0 p-0 text-danger fw-bold">₹{product.price}</p>
                  <div className="d-flex justify-content-between p-3 flex-wrap gap-2">
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => addToCart(product)}
                      disabled={
                        currentUser?.role !== 'admin' ||
                        cartItems.find(item => item.id === product.id)?.quantity >= 5
                      }
                    >
                      <i className="bi bi-cart-plus me-1"></i> Add to Cart
                    </button>

                    <button
                      className="btn btn-info btn-sm"
                      onClick={() => navigate(`/product/${product.id}`)}
                    >
                      <i className="bi bi-info-circle me-1"></i> More Info
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {filteredData.length === 0 && (
              <div className="text-center text-muted mt-5">
                <p>No products found for "{searchTerm}"</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
