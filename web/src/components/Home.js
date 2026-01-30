import axios from 'axios';
import React, { useEffect, useState } from 'react';

const BASE_URL = 'http://localhost:8181/recipes';

const Home = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get(BASE_URL)
      .then(res => setData(res.data))
      .catch(error => console.error(`Error fetching local data ${error}`));
  }, []);

  return (
    <div style={{ backgroundColor: '#f1f3f5', minHeight: '100vh' }}>
      {/* Full-width Carousel */}
      <div
        id="homeCarousel"
        className="carousel slide "
        data-bs-ride="carousel"
        data-bs-interval="2500"
        data-bs-pause="false"
        style={{ marginTop: '0px' }}
      >
        <div className="carousel-inner">
          {data.map((item, index) => (
            <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={item.id}>
              <img
                src={item.image}
                className="d-block w-100"
                alt={item.name}
                style={{ height: '450px', objectFit: 'cover' }}
              />
              <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
                <h5 className="fw-bold">{item.name}</h5>
                <p className="fw-semibold">{item.cuisine} Cuisine</p>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#homeCarousel"
          data-bs-slide="prev"
          style={{
            backgroundColor: 'rgba(0,0,0,0.3)',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            position: 'absolute',
            top: '40%',
            transform: 'translateY(-50%)',
            left: '15px',
            zIndex: 2
          }}
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#homeCarousel"
          data-bs-slide="next"
          style={{
            backgroundColor: 'rgba(0,0,0,0.3)',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            position: 'absolute',
            top: '40%',
            transform: 'translateY(-50%)',
            right: '15px',
            zIndex: 2
          }}
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"

          ></span>
          <span className="visually-hidden">Next</span>
        </button>
        {/* Static Section */}
        <div className="container mt-4">
          <div className="row justify-content-center">
            <div className="col-4 col-md-2 mb-2">
              <button className="btn btn-primary w-100 shadow">Angular</button>
            </div>
            <div className="col-4 col-md-2 mb-2">
              <button className="btn btn-success w-100 shadow">React</button>
            </div>
            <div className="col-4 col-md-2 mb-2">
              <button className="btn btn-warning w-100 shadow">Java</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
