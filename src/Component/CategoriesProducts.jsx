
import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addtoCartAPI } from "../redux/cartSlice";
import { addToWishlist } from "../redux/wishlistSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ReactPaginate from 'react-paginate';

import {
  allproducts,
  allcategories,
  categoryIdProducts,
} from "../Apis/apiHandlers";

// added for dropdown
import { ControlledMenu, MenuItem, useHover, useMenuState, SubMenu } from '@szhsin/react-menu';
import '@szhsin/react-menu/dist/index.css';
import '@szhsin/react-menu/dist/transitions/zoom.css';

export default function CategoriesProducts() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [dropdownCategory, setDropdownCategory] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openAccordions, setOpenAccordions] = useState([]);
  const [sortOption, setSortOption] = useState("");
  const [sortedProducts, setSortedProducts] = useState([]);
  const [finalpages, setFinalpages] = useState(1);
  const [selectedTitle, setSelectedTitle] = useState(
    <span>
      All Categories
    </span>
  );

  // Pagination State
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 12; // Products per page

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.user);
  const wishlistitems = useSelector((state) => state.wishlist);


  // for pagination
  const handlePageChange = ({ selected }) => {
    setPage(selected + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isProductInWishlist = (productId) => {
    return wishlistitems.wishlist.some(
      (item) => item.productId._id === productId
    );
  };

  useEffect(() => {
    let filtered = filteredProducts.filter((product) => !product.sold);

    if (sortOption === "highToLow") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortOption === "lowToHigh") {
      filtered.sort((a, b) => a.price - b.price);
    }

    setSortedProducts(filtered);
  }, [sortOption, filteredProducts]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const data = await allcategories();

        if (Array.isArray(data?.categories)) {
          setCategories(data.categories);

          setOpenAccordions([]);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        setLoading(true);
        let data;
        let nonSoldProducts = [];
        let currentPage = page;

        if (selectedSubCategory) {
          data = await categoryIdProducts(selectedSubCategory, currentPage, limit);
          setFinalpages(data.totalPages);
          console.log(data);
        } else if (selectedCategory) {
          data = await categoryIdProducts(selectedCategory, currentPage, limit);
          setFinalpages(data.totalPages);
          console.log(data);
        } else {
          data = await allproducts(currentPage, limit);
          setFinalpages(data.totalPages);
          console.log(data);
        }

        if (Array.isArray(data?.products)) {
          let filtered = data.products.filter((product) => !product.sold);
          nonSoldProducts = [...filtered];


          while (nonSoldProducts.length < 12 && currentPage < data.totalPages) {
            currentPage++;
            let additionalData;

            if (selectedSubCategory) {
              additionalData = await categoryIdProducts(selectedSubCategory, currentPage, limit);
            } else if (selectedCategory) {
              additionalData = await categoryIdProducts(selectedCategory, currentPage, limit);
            } else {
              additionalData = await allproducts(currentPage, limit);
            }

            if (!additionalData?.products.length) break;

            const additionalFiltered = additionalData.products.filter(product => !product.sold);
            nonSoldProducts = [...nonSoldProducts, ...additionalFiltered];


            if (nonSoldProducts.length > 12) {
              nonSoldProducts = nonSoldProducts.slice(0, 12);
            }
          }

          setFilteredProducts(nonSoldProducts);
          setTotalPages(data.totalPages);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryProducts();
  }, [selectedCategory, selectedSubCategory, page]);


  const toggleAccordion = (index) => {
    setOpenAccordions((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handleAddToCart = (product) => {
    if (!isAuthenticated) {
      toast.error("Please login to add items to the cart!");
      navigate("/login");
      return;
    }

    // Check if product belongs to "Replica Medals" category
    if (product.categoryName === "Replica Medals") {
      navigate(`/productdetails/${product._id}`);
      return;
    }

    dispatch(
      addtoCartAPI({ products: [{ productId: product._id, quantity: 1 }] })
    );
    toast.success("Product added to your cart!");
  };

  const handleAddToWishlist = (product) => {
    if (!isAuthenticated) {
      toast.error("Please login to add items to the wishlist!");
      navigate("/login");
      return;
    }
    dispatch(addToWishlist(product));
    toast.success("Product added to your wishlist!");
  };

  const handleCategorySelect = (category) => {
    if (category.subCategory.length > 0) {
      setSelectedCategory(category.id);
      setSelectedSubCategory(null);
      setPage(1);
    } else {
      setSelectedCategory(category.id);
      setSelectedSubCategory(null);
      setPage(1);
    }
  };

  const handleSubCategorySelect = (subcategoryId) => {
    setSelectedSubCategory(subcategoryId);
    setPage(1);
  };

  const showAllProducts = () => {
    setSelectedCategory(null);
    setSelectedSubCategory(null);
    setPage(1);
  };

  const handleProductClick = (product) => {
    if (product.parentCategory === "67caac91564f3d23758248c6") {
      navigate(`/customdetailedpage/${product._id}`);
    } else {
      navigate(`/productdetails/${product._id}`);
    }
  };

  const handleNextPage = () => {
    setTimeout(() => {
      const element = document.getElementById("product");
      if (element) {
        const offset = 50;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementPosition - offset,
          behavior: "smooth",
        });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 100);
    if (page < totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    setTimeout(() => {
      const element = document.getElementById("product");
      if (element) {
        const offset = 50;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementPosition - offset,
          behavior: "smooth",
        });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 100);
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };

  const handleSelect = (name) => {
    setSelectedTitle(
      <span>
        {name}
      </span>
    );
    document.body.click();
  };


  const ref = useRef(null);
  const [isOpen, setOpen] = useState(false);
  const { anchorProps, hoverProps } = useHover(isOpen, setOpen);

  return (
    <div id="product" className="categoriesproducts-section mb-5 mt-5">
      <div className="container-fluid">
        <div className="row gy-5">
          {/* Categories Section */}

          <div className="col-lg-12">
            <div className="top_filter d-flex custom_update mb-2">
              <div className="heading_bx d-flex">
                <div className="vertical-line"></div>
                <h3 className="title">All Products</h3>
              </div>
              <div className="filter_options d-flex custom_all_products">
                <select
                  className="form-select sort-select ms-2 pe-5"
                  aria-label="Sort Options"
                  onChange={(e) => setSortOption(e.target.value)}
                >
                  <option value="">Sort By</option>
                  <option value="highToLow">High - Low</option>
                  <option value="lowToHigh">Low - High</option>
                </select>

                <div className="form-select custom_dropdown d-flex justify-content-center align-items-center" ref={ref} {...anchorProps}>
                  {selectedTitle}
                </div>
                <ControlledMenu
                  {...hoverProps}
                  state={isOpen ? 'open' : 'closed'}
                  anchorRef={ref}
                  onClose={() => setOpen(false)}
                >
                  {categories.map((category, index) =>
                    category.subCategory.length > 0 ? (
                      <SubMenu label={category.name} key={index}>
                        {category.subCategory.map((sub, subIndex) => (
                          <MenuItem
                            key={subIndex}
                            onClick={() => {
                              handleSubCategorySelect(sub.id);
                              handleSelect(sub.name);
                            }}
                          >
                            {sub.name}
                          </MenuItem>
                        ))}
                      </SubMenu>
                    ) : (
                      <MenuItem
                        key={index}
                        onClick={() => {
                          handleCategorySelect(category);
                          handleSelect(category.name);
                        }}
                      >
                        {category.name}
                      </MenuItem>
                    )
                  )}
                </ControlledMenu>
              </div>
            </div>

            <div className="product_main">
              <div className="product_card">
                <div className="row px-2">
                  {loading ? (
                    <div className="col-12 d-flex justify-content-center">
                      <div
                        className="spinner-border text-warning border-1"
                        role="status"
                      >
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </div>
                  ) : sortedProducts.length > 0 ? (
                    sortedProducts.map((product) => (

                      <div className="col-12 col-md-3 p-2">
                        <div
                          key={product.id}
                          className="custom_product_card"
                        >
                          <Link
                            to={
                              product.parentCategory === "67caac91564f3d23758248c6"
                                ? `/customdetailedpage/${product._id}`
                                : `/productdetails/${product._id}`
                            }
                            className="product_carbx"
                          >
                            <div className="product_img position-relative">
                              <img
                                src={
                                  product.images?.[0]?.location ||
                                  "/assets/product-img/placeholder.png"
                                }
                                alt={product.name}
                                className="img-fluid"
                              />
                              <div className="overlap_content">
                                <div className="icon_sec">
                                  <a onClick={(e) => { e.preventDefault(); handleAddToWishlist(product); }}>
                                    <i className="far fa-heart"></i>
                                  </a>

                                </div>
                                {product.sold && (
                                  <div className="btn_sec">
                                    <a href="#">Sold</a>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="content_card">
                              <p>{product.name}</p>
                            </div>
                            <div className="price">
                              <span>$ {product.price}</span>
                              {product.discountedPrice && (
                                <span>
                                  <del>$ {product.discountedPrice}</del>
                                </span>
                              )}
                            </div>
                          </Link>
                        </div>
                      </div>

                    ))
                  ) : (
                    <div className="col-12 d-flex justify-content-center">
                      <div
                        className="spinner-border text-warning border-1"
                        role="status"
                      >
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Pagination Controls */}
                {/* <div className="pagination-controls text-center mt-4">
                  <button
                    onClick={handlePrevPage}
                    disabled={page === 1}
                    className="btn btn-primary me-2"
                  >
                    Previous
                  </button>
                  <span>
                    Page {page} of {totalPages}
                  </span>
                  <button
                    onClick={handleNextPage}
                    disabled={page >= totalPages}
                    className="btn btn-primary ms-2"
                  >
                    Next
                  </button>
                </div> */}
                {finalpages > 1 && (
                  <div className="pagination-wrapper d-flex justify-content-center my-4">
                    <ReactPaginate
                      previousLabel={"←"}
                      nextLabel={"→"}
                      breakLabel={"..."}
                      pageCount={finalpages}
                      marginPagesDisplayed={2}
                      pageRangeDisplayed={3}
                      onPageChange={handlePageChange}
                      containerClassName={"pagination react-paginate"}
                      pageClassName={"page-item"}
                      pageLinkClassName={"page-link"}
                      previousClassName={"page-item"}
                      previousLinkClassName={"page-link"}
                      nextClassName={"page-item"}
                      nextLinkClassName={"page-link"}
                      breakClassName={"page-item"}
                      breakLinkClassName={"page-link"}
                      activeClassName={"active"}
                      forcePage={page - 1}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <ToastContainer style={{ marginTop: "75px" }} /> */}
    </div>
  );
}
