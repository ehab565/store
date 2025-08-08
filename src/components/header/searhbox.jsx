import { GoSearch } from "react-icons/go";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./searchbox.css";
import {Link} from "react-router-dom";


function SearchBox() {

  const location=useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();
  

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
    setSuggestions([]); // إفراغ الاقتراحات بعد البحث
  };
  

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!searchTerm.trim()) {
        setSuggestions([]);
        return;
      }

      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${searchTerm}`
        );
        const data = await res.json();
        setSuggestions(data.products.slice(0, 5) || []);
      } catch (err) {
        console.error("Error fetching suggestions:", err);
        setSuggestions([]);
      }
    };

    const timer = setTimeout(() => {
      if (searchTerm) {
        fetchSuggestions();
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() =>{
    setSearchTerm("");
    setSuggestions([]);
  },[location])

  return (
    
    <div className="search_box_container">
      <form onSubmit={handleSubmit} className="search_box">
        <input
          value={searchTerm}
          onChange={(e) => {
            const value = e.target.value;
            setSearchTerm(value);
            if (value.trim() === "") {
              setSuggestions([]);
            }
          }}
          type="text"
          placeholder="ابحث عن منتج..."
          id="search"
          name="search"
         autoComplete="off"
        />
        <button type="submit">
          <GoSearch />
        </button>
      </form>

      {suggestions.length > 0 && (
        <ul className="sugges">
          {suggestions.map((item) => (
           <Link to={`/product/${item.id}`}>
             <li key={item.id}><img src={item.images[0]}/> 
               <span>{item.title}</span>
             </li>
           </Link>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBox;
