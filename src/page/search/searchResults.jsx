import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Trans from "../../components/trans";
import Loading from "../home/loading";
import Product from "../../components/slidepros/product";
import toast from "react-hot-toast";

function SearchResults() {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q");

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const fetchResults = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/search?q=${query}`);
        const data = await res.json();
        setResults(data.products || []);

        if (!data.products || data.products.length === 0) {
          toast.error(`لم يتم العثور على منتجات لـ "${query}"`);
        }
      } catch (error) {
        console.error("Error fetching search results:", error);
        setResults([]);
        toast.error("حدث خطأ أثناء جلب نتائج البحث");
      } finally {
        setLoading(false);
      }
    };

    if (query) {
      fetchResults();
    }
  }, [query]);

  return (
    <Trans key={query}>
      <div className="category-products">
        {loading ? (
          <Loading />
        ) :results.length > 0 ?
      (
        <div className="container">
          <div className="top_slide">
            <h2>Results for: {query}</h2>
          </div>

          <div className="slide_products">
            {results.length > 0 ? (
              results.map((item) => <Product key={item.id} item={item} />)
            ) : (
              <>
                <p>لا توجد منتجات لهذا البحث.</p>
              </>
            )}
          </div>
        </div>
      )
        :<p>No Results found.</p>}
      </div>
    </Trans>
  );
}

export default SearchResults;
