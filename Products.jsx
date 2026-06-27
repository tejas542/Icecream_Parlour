import React from 'react'
import Cards from "./Cards"

const Products=({products})=>{
    return (
        <>
        <h2>Product List</h2>
        <div className="container">
            <div className="row">
                {
                    products.map((p, i) => (
                    <div className="col" key={i}>
                        <Cards prod={p}/>
                    </div>
                    ))

                    
                }

            </div>
        </div>

        </>
    )
}

export default Products