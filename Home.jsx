import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <section className="home-page container my-5 py-5 rounded-5 shadow-sm">
      <div className="row align-items-center mb-5">
        <div className="col-lg-6 text-center text-lg-start">
          <h1 className="display-5 fw-bold hero-title">Taste the Joy of Every Scoop</h1>
          <p className="lead mb-4">
            At Sujal Ice Cream Parlour, every flavor is made with fresh ingredients and a sprinkle of love. Explore our
            handcrafted menu, seasonal specials, and feel-good family treats.
          </p>
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
            <Link className="btn btn-primary btn-lg" to="/products">
              View Products
            </Link>
            <Link className="btn btn-outline-secondary btn-lg" to="/offers">
              Today's Offers
            </Link>
          </div>
        </div>
        <div className="col-lg-6 text-center mt-4 mt-lg-0">
          <div className="p-4 rounded-4 shadow-sm bg-light">
            <h4 className="mb-3">Fresh Flavors</h4>
            <p className="mb-0">
              Try our best-selling scoops like Chocolate Heaven, Mango Magic, and Cookies & Cream. Delicious made easy.
            </p>
          </div>
        </div>
      </div>

      <div className="row text-center mb-5">
        <div className="col-md-4 mb-3">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Fast Delivery</h5>
              <p className="card-text">Get your favorite ice cream delivered fresh and chilled right to your doorstep.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Seasonal Specials</h5>
              <p className="card-text">Discover limited-time flavors and offer bundles that make every visit exciting.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Family Friendly</h5>
              <p className="card-text">A cozy spot for sweet moments with friends and family in every scoop.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <h2>Why Choose Sujal?</h2>
          <ul className="list-unstyled mt-3">
            <li className="mb-2">• Handmade flavors made daily</li>
            <li className="mb-2">• Premium ingredients with no artificial colors</li>
            <li className="mb-2">• Easy online ordering and store pickup</li>
          </ul>
        </div>
        <div className="col-md-6 text-center">
          <div className="border rounded-4 p-4 bg-white shadow-sm">
            <h5>Featured Flavor</h5>
            <p className="mb-2">Strawberry Blast</p>
            <p className="text-muted mb-0">A creamy strawberry scoop topped with fresh berries and crunchy waffle pieces.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
