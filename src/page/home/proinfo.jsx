import {
  FaRegHeart,
  FaHeart,
  FaShare,
  FaStar,
  FaStarHalfAlt,
  FaCartArrowDown,
} from "react-icons/fa";
  "react-icons/fa";
import { useContext } from "react";
import { CartContext } from "../../components/context/cartContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function ProInfo({ product }) {
  const navigate = useNavigate();
  const {
    cartItem,
    addToCart,
    addToFavorites,
    favorites,
    removeFromFavorites,
  } = useContext(CartContext);

  const isInCart = cartItem.some((i) => i.id === product.id);
  const isInFavorites = favorites.some((i) => i.id === product.id);

  const handleAddToCart = () => {
    if (!isInCart) {
      addToCart(product);
      toast.success(
        <div className="toast-wrapper">
          <img src={product.images[0]} alt="" className="toast-img" />
          <div className="toast-content">
            <strong>{product.title}</strong> Added to cart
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
      removeFromFavorites(product.id);
      toast.error(`${product.title} removed from favorites`);
    } else {
      addToFavorites(product);
      toast.success(`${product.title} Added to favorites`);
    }
  };

  return (
    <div className="details_item">
      <h1 className="name">{product.title}</h1>

      <div className="star">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfAlt />
      </div>


      <p className="price">${product.price}</p>
      <h5>
        Availability: <span>{product.availabilityStatus || "In stock"}</span>
      </h5>
      <h5>
        Brand: <span>{product.brand}</span>
      </h5>

      <p className="desc">{product.description}</p>

      <h5 className="stock">
        <span>Hurry Up! Only</span> <span>{product.stock}</span>{" "}
        <span>products left in stock</span>
      </h5>

      <button
        className={`btn ${isInCart ? "in-cart" : ""}`}
        onClick={handleAddToCart}
      >
        {isInCart ? "Item in cart" : "Add to cart"} <FaCartArrowDown />
      </button>

      <div className="icon">
        <span
          className={`${isInFavorites ? "in-favorites" : ""}`}
          onClick={handleFavorites}
          style={{ cursor: "pointer" }}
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

export default ProInfo;
