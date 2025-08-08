import "./home.css";
import SlidePros from "../../components/slidepros/slidepro";
import HeroSlider from "../../components/HeroSilder";
import { useEffect, useState } from "react";
import Loading from "./loading";  
import  Trans  from "../../components/trans";

const categories = [
  "smartphones",
  "mobile-accessories",
  "laptops",
  "tablets",
  "sports-accessories",
  "sunglasses",
];

function Home() {
  const [productsData, setProductsData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const results = await Promise.all(
          categories.map(async (category) => {
            const res = await fetch(`https://dummyjson.com/products/category/${category}`);
            const data = await res.json();
            return { [category]: data.products };
          })
        );
        setProductsData(Object.assign({}, ...results));
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <Trans>
      <div>
        <HeroSlider />
        {loading ? (
          <Loading />
        ) : (
          categories.map((category) => (
            <SlidePros
              key={category}
              title={category.replace("-", " ")}
              data={productsData[category] || []}
            />
          ))
        )}
      </div>
    </Trans>
  );
}

export default Home;
