import React from 'react'
import './Cards.css'

const Cards = ({prod}) => {
  return (
    <div className="card" style={{ width: "18rem" }}>
      <img src={prod.image} className="card-img-top custom_img" alt="..." />
      <div className="card-body">
        <h5 className="card-title">{prod.name}</h5>
        <p className="card-text">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi neque
          nihil numquam omnis, perferendis alias?
        </p>
        <p>Price : {prod.price}</p>
        <a href="#" className="btn btn-primary me-2">
          Add to Cart
        </a>
        <button className="btn btn-warning">Buy Now</button>
      </div>
    </div>
  )
}
export default Cards