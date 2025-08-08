import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Product from "../../components/slidepros/product";
import Loading from "../home/loading";
import './category.css';
import Trans from "../../components/trans"

function Category() {
  const { category } = useParams();
  const [categoryPros, setCategoryPros] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/category/${category}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Products data:", data); // تأكد هنا
        setCategoryPros(data.products);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setCategoryPros([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [category]);

  // لتنسيق اسم التصنيف (حرف أول كبير)
  const formattedCategory = category
    ? category.charAt(0).toUpperCase() + category.slice(1)
    : "";

  return (
    <Trans key={category}>
      <div className="category-products">
        {loading ? (
          <Loading />
        ) : (
          <div className="container">
            <div className="top_slide">
              <h2>{formattedCategory}: </h2>
              <p>تصفح منتجات تصنيف {formattedCategory}</p>
            </div>

            <div className="slide_products">
              {categoryPros.length > 0 ? (
                categoryPros.map((item) => <Product key={item.id} item={item} />)
              ) : (
                <p>لا توجد منتجات في هذا التصنيف.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </Trans>
  );
}

export default Category;

