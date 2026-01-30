import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import CartContext from "../context/CartContext";
import UserContext from '../context/UserContext';


const BASE_URL = 'http://localhost:8181/recipes';

function Header() {
    const [recipe, setRecipe] = useState(null);
    const { getCartCount } = useContext(CartContext);
    const cartCount = getCartCount();
    const { currentUser, logoutUser } = useContext(UserContext);


    useEffect(() => {
        axios.get(BASE_URL)
            .then(res => {
                if (res.data.length > 0) {
                    setRecipe(res.data[0]); // take only the first object
                }
            })
            .catch(error => console.error("Error fetching recipe:", error));
    }, []);

    const backgroundStyle = recipe?.image
        ?
        {
            backgroundImage: `url(${recipe.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            height: '56px', // match image height
            display: 'flex',
            alignItems: 'center',
        }

        : {};

    return (
        <nav className="navbar navbar-expand-lg navbar-dark" style={backgroundStyle}>
            <div className="container-fluid"
                style={{
                    backgroundColor: 'rgba(0, 0, 0, 0.85)', // very light dark overlay
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 1rem',
                    height: '56px'
                }}
            >
                <div className="row w-100 align-items-center">
                    {/* Full-width navbar with logo and links */}
                    <div className="col-12 d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                            <img
                                src={recipe?.image || "/logo192.png"}
                                alt="Logo"
                                style={{ width: "40px", height: "40px", marginRight: "10px", borderRadius: "5px" }}
                            />
                            <Link className="navbar-brand" to="/">e-Cart</Link>
                        </div>

                        <button
                            className="navbar-toggler"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#navbarSupportedContent"
                            aria-controls="navbarSupportedContent"
                            aria-expanded="false"
                            aria-label="Toggle navigation"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>

                        <div className="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 d-flex align-items-center">
                                <li className="nav-item">
                                    <Link className="nav-link" to="/">Home</Link>
                                </li> |
                                <li className="nav-item">
                                    <Link className="nav-link" to="/products">Products</Link>
                                </li> |
                                <li className="nav-item d-flex align-items-center">
                                    <Link className="nav-link" to="/users">Users</Link> |
                                    <Link className="nav-link" to="/cart">
                                        <div className="position-relative d-inline-block">
                                            <i className="bi bi-cart-fill" style={{ fontSize: "1.2rem" }}></i>
                                            {//cartCount > 0 && 
                                                (
                                                    <span
                                                        className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                                                        style={{ fontSize: '0.65rem', marginTop: "4px" }}
                                                    >
                                                        {cartCount}
                                                    </span>
                                                )}

                                        </div>
                                    </Link>
                                </li>
                                <li className="d-flex ms-4">
                                    {/* User Info or Login */}
                                    {currentUser ? (                                       
                                            <li className="nav-item">
                                                <button className="btn btn-outline-light btn-sm" onClick={logoutUser}>
                                                    Logout
                                                </button>
                                            </li>                                       
                                    ) : (
                                        <li className="nav-item">
                                            <Link className="btn btn-outline-light btn-sm" to="/login">
                                                Login
                                            </Link>
                                        </li>
                                    )}
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Header;
