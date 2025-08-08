import { FaStar } from "react-icons/fa";
import { FaStarHalfStroke } from "react-icons/fa6";
import { FaCartArrowDown } from "react-icons/fa";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { FaShare } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/cartContext";
import { FaCheck } from "react-icons/fa";
import toast from "react-hot-toast";

function Product({ item }) {
  const navigate = useNavigate();
  const {
    cartItem,
    addToCart,
    addToFavorites,
    favorites,
    removeFromFavorites,
  } = useContext(CartContext);

  const isInCart = cartItem.some((i) => i.id === item.id);
  const isInFavorites = favorites.some((i) => i.id === item.id);

  const handleAddToCart = () => {
    if (!isInCart) {
      addToCart(item);
      toast.success(
        <div className="toast-wrapper">
          <img src={item.images[0]} alt={item.title} className="toast-img" />
          <div className="toast-content">
            <strong>{item.title}</strong> Added to cart
            <div>
              <button className="btn" onClick={() => navigate("/cart")}>
                View Cart
              </button>
            </div>
          </div>
        </div>,
        { duration: 3500 }
      );
    }
  };

  const handleFavorites = () => {
    if (isInFavorites) {
      removeFromFavorites(item.id);
      toast.error(`${item.title} removed from favorites`);
    } else {
      addToFavorites(item);
      toast.success(`${item.title} Added to favorites`);
    }
  };

  return (
    <div className={`product ${isInCart ? "in-cart" : ""}`}>
      <Link to={`/product/${item.id}`}>
        {isInCart && (
          <span className="status">
            <FaCheck />
          </span>
        )}
        <div className="img_product">
          <img src={item.images[0]} alt={item.title} />
        </div>
        <p className="name_product">{item.title}</p>
        <div className="star">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStarHalfStroke />
        </div>
        <p className="price">
          <span>${item.price}</span>
        </p>
      </Link>

      <div className="icon">
        <span className="btn_c" onClick={handleAddToCart}>
          <FaCartArrowDown />
        </span>

        <span
          className={isInFavorites ? "in-favorites" : ""}
          onClick={handleFavorites}
        >
          {isInFavorites ? <FaHeart /> : <FaRegHeart />}
        </span>

        <span>
          <FaShare />
        </span>
      </div>
    </div>
  );
}

export default Product;
