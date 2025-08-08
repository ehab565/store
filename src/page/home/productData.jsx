import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import SlidePros from "../../components/slidepros/slidepro";
import Loading from  "./loading"
import "./productData.css";
import {useContext} from "react";
import { CartContext } from "../../components/context/cartContext";
import ProImg from "./proimg";
import ProInfo from "./proinfo";
import Trans from "../../components/trans";
function ProductData() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loadingRelated, setLoadingRelated] = useState(true);
   const { cartItem, addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(item);
    toast.success(
      <div className="toast-wrapper">
         <img src={item.images[0]} alt="" className="toast-img"/>
         <div className="toast-content">
            <strong>{item.title}</strong>
            Added to cart
             <div>
               <button className="btn" onClick={()=>navigate('/cart')}>View Cart</button>
             </div>
         </div>
      </div>
      ,{duration:3500}
    )
  }
  // جلب بيانات المنتج
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product:", error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  // جلب المنتجات المرتبطة حسب الفئة
  useEffect(() => {
    if (!product) return;

    fetch(`https://dummyjson.com/products/category/${product.category}`)
      .then((res) => res.json())
      .then((data) => {
        setRelatedProducts(data.products);
      })
      .catch((err) => {
        console.log("Error fetching related products:", err);
      })
      .finally(() => setLoadingRelated(false));
  }, [product?.category]);

  if (loading) return <Loading />;
  if (!product) return <p>Product not found</p>;

  return (
   <Trans key={id}>
     <div>
       <div className="item_details">
         <div className="container">

           <ProImg product={product}/>

           <ProInfo product={product}/>
         </div>
       </div>

       {loadingRelated ? (
         <Loading />
       ) : (
         <SlidePros title="Related Products" data={relatedProducts || []} />
       )}
     </div>
   </Trans>
  );
}

export default ProductData;
