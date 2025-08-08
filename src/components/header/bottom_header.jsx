import { IoMdMenu } from "react-icons/io";
import { FaArrowDown } from "react-icons/fa6";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { PiSignInBold } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Accessories", path: "/Accessories" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

function BottomHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const location = useLocation();

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => {
        console.log("Categories data:", data); // تأكد من نوع البيانات
        setCategories(data);
      })
      .catch((err) => {
        console.error("Failed to fetch categories:", err);
      });
  }, []);

  return (
    <div className="bottom_header">
      <div className="container">
        <div className="nav">
          <div className="category_nav">
            <div className="category_btn" onClick={() => setIsOpen(!isOpen)}>
              <IoMdMenu />
              <p>Browse Category</p>
              <FaArrowDown />
            </div>

            {isOpen && (
              <div className="category_nav_list">
                {categories.map((cat, idx) => {
                  // اذا cat نص:
                  if (typeof cat === "string") {
                    return (
                      <Link key={cat} to={`/category/${cat}`}>
                        {cat}
                      </Link>
                    );
                  }
                  // اذا cat كائن:
                  if (typeof cat === "object" && cat !== null) {
                    return (
                      <Link key={cat.slug || idx} to={`/category/${cat.slug || ""}`}>
                        {cat.name || "Unnamed Category"}
                      </Link>
                    );
                  }
                  // fallback
                  return null;
                })}
              </div>
            )}
          </div>

          <ul className="nav_links">
            {navLinks.map((link) => (
              <li
                key={link.name}
                className={location.pathname === link.path ? "active" : ""}
              >
                <Link to={link.path}>{link.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="sign_regs_icon">
          <Link to="/login">
            <PiSignInBold />
          </Link>
          <Link to="/register">
            <FaUserPlus />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BottomHeader;


