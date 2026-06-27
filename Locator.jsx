import React from 'react'
import './Locator.css'

import { MdEmail } from 'react-icons/md'
import { FaPhoneAlt } from 'react-icons/fa'

const Locator = () => {
  return (
    <section className="page-section container my-5 py-4 rounded-5">
      <h2 className="mb-4">Store Locator</h2>
      <div className="row">
        <div className="col-md-5">
          <div className="card p-3 mb-3">
            <h3>Sujal Icecream Parlour</h3>
            <address>
              104, ABC Building
              <br /> LNM Sector
              <br /> XYZ Road
              <br /> Awasari (Kh)
              <br /> 411412
            </address>
            <p>
              <MdEmail /> ceo@sujalicecream.com
            </p>
            <p>
              <FaPhoneAlt /> 8989898978
            </p>
          </div>
        </div>
        <div className="col-md-7">
          <iframe
            className="mapStore"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30182.4625322133!2d73.9673641!3d18.984093100000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdd316deefde947%3A0xdc9359cafc720aee!2sAwasari%20Khurd%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1781584984889!5m2!1sen!2sin"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Store location map"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  )
}

export default Locator