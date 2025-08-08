import { Link } from "react-router-dom";
import { GoSearch } from "react-icons/go";
import { FaHeartCircleCheck } from "react-icons/fa6";
import { BsCart4 } from "react-icons/bs";
import "./header.css";
import { useState } from "react";
import { CartContext } from "../context/cartContext";
import { useContext } from "react";
import SearchBox from "./searhbox";

function TopHeader() {
    const { cartItem, favorites } = useContext(CartContext);
    return (
        <div className="top_header">
            <div className="container">
                <Link className="logo" to="/">
                    Ehab Naser
                </Link>

                <SearchBox />
                <div className="header_icon">
                    <div className="icon">
                        <Link to="/favorites">
                            <FaHeartCircleCheck />
                            <span className="count">{favorites.length}</span>
                        </Link>
                    </div>

                    <div className="icon">
                        <Link to="/cart">
                            <BsCart4 />
                            <span className="count">{cartItem.length}</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default TopHeader;
