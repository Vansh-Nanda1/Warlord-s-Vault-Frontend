import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import img1 from "/assets/icon/homeb.png";
import img2 from "/assets/icon/shopping-bag.png";
import img3 from "/assets/icon/loupe.png";
import img4 from "/assets/icon/shopping-cart.png";
import img5 from "/assets/icon/auction.png";


export default function BottomHeader() {
  const [showSearchBar, setShowSearchBar] = useState(false);
  const items = useSelector((state) => state.cart.cart);

  const handleSearchClick = () => {
    setShowSearchBar(!showSearchBar);
  };

  return (
    <>
      <section className="bottom_footer_wrapper">
        <div className="container">
          <div className="row">
            <div className="bottom_menu d-flex justify-content-between align-items-center">
              <div className="link">
                <Link to="/">
                  <span>
                    <img src={img1} alt="Home Icon" />
                  </span>
                  Home
                </Link>
              </div>
              {/* <div className="link">
                <Link to="shop">
                  <span>
                    <img src={img2} alt="Shop Icon" />
                  </span>
                  Shop
                </Link>
              </div> */}
              <div className="link">
                <a href="search" >
                  <span>
                    <img src={img3} alt="Search Icon" />
                  </span>
                  Search
                </a>
              </div>
              <div className="link position-relative">
                <Link to="cart">
                  <span>
                    <img
                      src={img4}
                      alt="Cart Icon"
                    />
                  </span>
                  Cart
                </Link>
                <div className="count-box1">
                <p>{items?.products?.length}</p>
                </div>
              </div>
              <div className="link">
                <Link to="upcomingauction">
                  <span>
                    <img src={img5} alt="Auction Icon" />
                  </span>
                  Auction
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Search Bar */}
      {showSearchBar && (
        <div className="full-width-search-bar">
          <div className="container d-flex align-items-center">
            <input
              type="text"
              className="form-control"
              placeholder="Type to search..."
            />
            <button
              className="btn btn-danger close-search ms-2"
              onClick={handleSearchClick}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
