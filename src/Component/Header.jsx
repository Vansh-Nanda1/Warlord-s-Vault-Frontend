import React, { useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import "bootstrap/dist/js/bootstrap.bundle.min";
import MobileMenu from "./MobileMenu";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  allcategories,
  categoriesslilider,
  getAllCart,
  logout,
} from "../Apis/apiHandlers";
import Cookies from "js-cookie";
import { getCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../redux/ProfileSlice";
import { loginUser } from "../redux/userSlice";
import { color } from "framer-motion";

import img1 from "/assets/icon/social/icons8-ebay-an-e-commerce-website-that-facilitates-consumer-to-consumer-96.png";
import img2 from "/assets/icon/social/icons8-youtube-48.png";
import img3 from "/assets/icon/social/icons8-instagram-48.png";
import img4 from "/assets/icon/social/icons8-facebook-logo-48.png";
import img5 from "/assets/logo.png";
import img6 from "/assets/logo.png";







// added by kartik 
import { ControlledMenu, MenuItem, useHover, useMenuState, SubMenu } from '@szhsin/react-menu';
import '@szhsin/react-menu/dist/index.css';
import '@szhsin/react-menu/dist/transitions/zoom.css';

export default function Header() {
  const [cart, setCartitems] = useState('0');
  const cartitems = useSelector((state) => state.cart.cart);


  useEffect(() => {
    setTimeout(() => {
      // console.log(cartitems);
      setCartitems(Object.keys(cartitems.products).length);
      // console.log(Object.keys(cartitems.products).length);
    }, 1000)
  }, [cartitems]);

  // added by kartik 
  const ref = useRef(null);
  const [isOpen, setOpen] = useState(false);
  const { anchorProps, hoverProps } = useHover(isOpen, setOpen);

  const items = useSelector((state) => state.cart.cart);
  const wishlistItems = useSelector((state) => state.wishlist.wishlist);

  const [showSearchBar, setShowSearchBar] = useState(false);
  const [categories, setCategories] = useState([]);
  const [dropdownCategory, setDropdownCategory] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loadingCart, setLoadingCart] = useState(false);

  // console.log(items, "items");
  const { user, isLoading, error, isAuthenticated } = useSelector(
    (state) => state.user
  );
  // console.log("isAuthenticated---------------",isAuthenticated)

  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      dispatch({
        type: "user/setUser",
        payload: JSON.parse(storedUser),
      });
    }
  }, [dispatch]);
  useEffect(() => {
    const handleScroll = () => {
      const nav = document.querySelector(".navbar");
      if (document.documentElement.scrollTop > 20) {
        nav.classList.add("header-scrolled");
      } else {
        nav.classList.remove("header-scrolled");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const getAllCategories = async () => {
      const response = await allcategories();
      // console.log("response of category : ", response.categories);
      setDropdownCategory(response.categories);
    };

    getAllCategories();
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await categoriesslilider();
        // console.log("Fetched Data:", response);

        if (Array.isArray(response?.data)) {
          setCategories(response.data);
        } else {
          // console.error("Invalid API response format:", response);
        }
      } catch (error) {
        // console.error("Failed to fetch categories slider data:", error);
      }
    };

    fetchCategories();

    const fetch = async () => {
      dispatch(getCart());
    };
    fetch();
  }, []);

  const handleSearchClick = () => {
    setShowSearchBar(!showSearchBar);
  };

  const handleLogout = async () => {
    try {
      // console.log("Cookies before logout:", Cookies.get());

      await logout();
      Cookies.remove("authToken", { path: "/" });

      // console.log("Cookies after logout:", Cookies);
      localStorage.clear();
      sessionStorage.clear();
      window.location.reload();
      navigate("/login");
      // setTimeout(() => {

      // }, 10);
      toast.success("Logged out successfully!");
    } catch (error) {
      toast.error("Logout failed: " + error.message);
    }
  };

  const handleSearch = async (e) => {
    // console.log(e.target.value)
    let query = e.target.value;

    const response = await fetch(
      `https://jb-node.onrender.com/api/v1/products/search?productKeyword=${query}`
    );
    // console.log(response)
    const data = await response.json();
    // console.log(data)
  };

  const handleCartClick = async (e) => {
    e.preventDefault(); // Prevent immediate navigation

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    setLoadingCart(true); // Show spinner

    try {
      dispatch(getCart()); // Fetch cart data
      // navigate("/cart"); // Navigate after loading
      window.location.href = "/cart"
    } catch (error) {
      console.error("Error loading cart:", error);
    } finally {
      setLoadingCart(false); // Hide spinner
    }
  };




  return (
    <>
      <div className="nav-group">
        <div className="top-section">
          <div className="container-fluid px-4">
            <div className="row justify-content-center align-items-center">
              <div className="col-lg-1"></div>
              <div className="col-lg-11 ps-5">
                <div className="topbar-link-main-box d-flex justify-content-between gap-4">
                  <div className="d-flex align-items-center gap-4">
                    <div className="topbar-link">
                      <a href="tel:0478 639 410">
                        <i className="fa-solid fa-phone me-2"></i> 0478 639 410
                      </a>
                    </div>
                    <div className="topbar-link">
                      <a href="tel:0892765113">
                        <i className="fa-solid fa-phone me-2"></i> 08 9276 5113
                      </a>
                    </div>
                    <div className="topbar-link">
                      <a
                        href="https://www.google.com/maps?q=2/135+Russell+St,+6062,+Morley,+WA"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="fa-solid fa-location-dot me-2"></i> 2/135
                        Russell St, Morley, Western Australia, 6062
                      </a>
                    </div>
                  </div>
                  <div className="d-flex gap-4">
                    {/* for social media icons */}
                    <div className="topbar-link">
                      <div className="icon-box-main d-flex gap-3">
                        <div className="card-icon-box position-relative d-flex align-items-center ebay_icon">
                          <a href="https://www.ebay.com.au/str/nathansmilitarystore" className="" target="_blank">
                            <img src={img1} className="img-fluid ebayIcon" alt="ebay" />
                          </a>
                        </div>

                        <div className="card-icon-box position-relative d-flex align-items-center">
                          <a target="_blank" href="https://www.youtube.com/@jbmilitaryantiques2351">
                            <img src={img2} className="img-fluid social_icons" alt="youtube" />
                          </a>
                        </div>

                        <div className="card-icon-box position-relative d-flex align-items-center">
                          <a target="_blank" href="https://www.instagram.com/jb_military_antique_auctions?igsh=MTkycGV6bmgzdzB5">
                            <img src={img3} className="img-fluid social_icons" alt="Instagram" />
                          </a>
                        </div>

                        <div className="card-icon-box position-relative d-flex align-items-center">
                          <a target="_blank" href="https://www.facebook.com/people/JB-Military-Antique-Auctions/100071615363458/">
                            <img src={img4} className="img-fluid social_icons" alt="facebook" />
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="topbar-link mt-1 d-flex align-items-center">
                      <div className="icon-box-main d-flex gap-3">
                        <div className="like-icon-box position-relative d-flex align-items-center">
                          <Link to={isAuthenticated ? "/wishlist" : "/login"}>
                            <i className="fa-regular fa-heart"></i>
                          </Link>
                        </div>

                        <div className="card-icon-box position-relative d-flex align-items-center">
                          <Link onClick={handleCartClick}>
                            <i className="fas fa-cart-plus"></i>
                            <div className="position-absolute rounded-circle text-dark d-flex justify-content-center align-items-center" style={{ backgroundColor: '#e6af17', fontSize: '10px', width: '18px', height: '18px', top: '-9px', right: '-6px' }}>{cart}</div>
                          </Link>
                        </div>

                        <div className="icon-box">
                          <div className="dropdown">
                            <Link
                              to="#"
                              className="dropdown-toggle no-arrow"
                              id="profileDropdown"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                            >
                              <i className="fas fa-user-circle fa-2x"></i>
                            </Link>

                            <ul className="dropdown-menu dropdown-menu-end">
                              {isAuthenticated ? (
                                <>
                                  <li>
                                    <Link
                                      className="dropdown-item"
                                      to="/profile"
                                    >
                                      <i className="fa-solid fa-user me-1"></i>{" "}
                                      Profile
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      className="dropdown-item"
                                      to="/orders"
                                    >
                                      <i className="fa-solid fa-truck-fast me-1"></i>{" "}
                                      Orders
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      className="dropdown-item"
                                      onClick={handleLogout}
                                    >
                                      <i className="fa-solid fa-right-from-bracket me-1"></i>{" "}
                                      Logout
                                    </Link>
                                  </li>
                                </>
                              ) : (
                                <li>
                                  <Link className="dropdown-item" to="/login">
                                    <i className="fa-solid fa-right-from-bracket me-1"></i>{" "}
                                    Login
                                  </Link>
                                </li>
                              )}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* top-section end */}

        {/* navbar section  start */}
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">
              <img src={img5} alt="" />
            </Link>
            <a
              data-bs-toggle="offcanvas"
              href="#offcanvasExample"
              role="button"
              aria-controls="offcanvasExample"
              className="d-lg-none"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                fill="currentColor"
                className="bi bi-list"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  fill="#000"
                  d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
                />
              </svg>
            </a>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav ms-auto mb-2 gap-3 mb-lg-0">
                <li className="nav-item">
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "nav-link active-link" : "nav-link"
                    }
                    aria-current="page"
                    to="/"
                  >
                    Home
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "nav-link active-link" : "nav-link"
                    }
                    aria-current="page"
                    to="/productcategorized/67caac47564f3d23758248c2"
                  >
                    Replica Guns
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "nav-link active-link" : "nav-link"
                    }
                    aria-current="page"
                    to="/shop"
                  >
                    Categories
                  </NavLink>
                </li>
                <li className="nav-item">
                  <div className="nav-link" ref={ref} {...anchorProps}>
                    MEDALS <i className="fa-solid fa-caret-down"></i>
                  </div>

                  <ControlledMenu
                    {...hoverProps}
                    state={isOpen ? 'open' : 'closed'}
                    anchorRef={ref}
                    onClose={() => setOpen(false)}
                  >
                    <Link className="custom_dropdown_btn" to='/customizemedal'><MenuItem>Customize Medal</MenuItem></Link>
                    {dropdownCategory
                      .filter(
                        (category) =>
                          category.name === "Replica Medals" ||
                          category.name === "Original Medals"
                      )
                      .map((category, index) =>
                        category.subCategory.length > 0 ? (
                          <SubMenu label={category.name} key={index}>
                            {/* <i className="fa-solid fa-angle-right"></i> */}
                            {category.subCategory.map((sub, subIndex) => (
                              <Link to={`/productcategorized/${sub.id}`} className="dropdown-link-sub">
                                <MenuItem key={subIndex}>
                                  {/* {console.log("clicked")} */}
                                  {sub.name}
                                </MenuItem>
                              </Link>
                            ))}
                          </SubMenu>
                        ) : (
                          <SubMenu key={index}>
                            <Link to={`/productcategorized/${category.id}`}>
                              {category.name}
                            </Link>
                          </SubMenu>
                        )
                      )}
                    <Link className="custom_dropdown_btn" to='/medalmounting'><MenuItem>Medal Mounting & Research</MenuItem></Link>
                  </ControlledMenu>
                </li>

                <li className="nav-item">
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "nav-link active-link" : "nav-link"
                    }
                    aria-current="page"
                    to="/upcomingauction"
                  >
                    Auctions
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "nav-link active-link" : "nav-link"
                    }
                    aria-current="page"
                    to="/sell-to-us"
                    onClick={() => {
                      localStorage.setItem("selling", true)
                    }}
                  >
                    Selling ?
                  </NavLink>
                </li>
                {/* <li className="nav-item">
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "nav-link active-link" : "nav-link"
                    }
                    aria-current="page"
                    to="medalmounting"
                  >
                    Medal Mounting
                  </NavLink>
                </li> */}
                <li className="nav-item">
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "nav-link active-link" : "nav-link"
                    }
                    aria-current="page"
                    to="solditems"
                  >
                    Sold Items
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "nav-link active-link" : "nav-link"
                    }
                    aria-current="page"
                    to="aboutpage"
                  >
                    About
                  </NavLink>
                </li>
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                  <li className="nav-item search-icon">
                    <NavLink
                      className={({ isActive }) =>
                        isActive ? "nav-link active-link" : "nav-link"
                      }
                      aria-current="page"
                      // onClick={handleSearchClick}
                      to="search"
                    >
                      <i className="fa-solid fa-magnifying-glass"></i>
                    </NavLink>
                  </li>
                </ul>
              </ul>
              <form className="header-btn ms-3">
                <Link to="contact">
                  Contact
                </Link>
              </form>
            </div>
          </div>
        </nav >
        {/* navbar section  end */}

        < div className="main-logo" >
          <Link to="/">
            <img src={img6} className="img-fluid ms-0" alt="" />
          </Link>
        </div >
      </div >
      <MobileMenu />
    </>
  );
}
