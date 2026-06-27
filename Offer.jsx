import React from 'react'
import './Offer.css'
import img1 from '../assets/icecream1.jpeg'

const Offer = () => {
  return (
    <section className="page-section container my-5 py-4 rounded-5">
      <h2 className="mb-4">Special Offer</h2>
      <div className="row">
        <div className="col-12">
          <iframe
            className="youtubeVideo"
            src="https://www.youtube.com/embed/Jx7N5Svuw9I?si=Ufl6rmCnuE_TkS3E"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </div>
      <div className="text-center mt-3">
        <img src={img1} className="img-fluid customimg" alt="Ice cream special" />
      </div>
    </section>
  )
}

export default Offer