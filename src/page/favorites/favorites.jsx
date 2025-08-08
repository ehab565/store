import React, { useContext } from "react";
import { CartContext } from "../../components/context/cartContext";
import  Trans  from "../../components/trans";
import Product from "../../components/slidepros/product";
import "./favorites.css";

function Favorites(){
  const {favorites} = useContext(CartContext);
    return(
        <Trans>
          <div className="category_products favorites">
            <div className="container">
              <div className="top_slide">
                <h2>Favorites</h2>
                <p>Your favorite products</p>
              </div>
              {favorites.length ===0?(
                <p>No favorites yet.</p>
              ):(
                <div className="products">
                  {favorites.map((item)=>(
                   <Product key={item.id} item={item} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </Trans>
    )
}
export default Favorites;