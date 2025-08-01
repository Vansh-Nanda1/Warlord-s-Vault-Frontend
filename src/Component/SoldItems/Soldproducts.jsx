
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToWishlist } from "../../redux/wishlistSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { soldproducts } from "../../Apis/apiHandlers";
import ReactPaginate from 'react-paginate';

export default function Soldproducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [finalpages, setFinalpages] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortBy, setSortBy] = useState("");

  const limit = 12;

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await soldproducts(currentPage, limit, sortBy);
        setFinalpages(data.totalPages);
        if (Array.isArray(data?.products)) {
          setProducts(data.products);
          setTotalPages(data.totalPages);
        } else {
          throw new Error("Products response is not an array.");
        }
      } catch (error) {
        toast.error("Failed to fetch products!");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [currentPage, sortBy]);

  const handleAddToWishlist = (product) => {
    if (!isAuthenticated) {
      toast.error("Please login to add items to the wishlist!");
      navigate("/login");
      return;
    }
    dispatch(addToWishlist(product));
    toast.success("Product added to your wishlist!");
  };

  const handlePageChange = ({ selected }) => {
    // if (selected+1 > curr) {
    //   setPage(selected+1);
    //   console.log("next");
    // } else if (selected + 1 < curr) {
    //   setPage(selected+1)
    //   console.log("previous");
    // }
    setCurrentPage(selected + 1);
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  return (
    <div className="categoriesproducts-section mb-5 mt-5">
      <div className="container-fluid">
        <div className="row gy-5">
          <div className="col-lg-12">
            <div className="top_filter d-flex justify-content-between align-items-center">
              <div className="heading_bx">
                <h3>Sold Products</h3>
              </div>
            </div>
            <div className="product_main">
              <div className="product_card3">
                <div className="row px-2">
                <div className="row mb-3">
            <div className="col-md-3 offset-md-9">
              <select
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="">Sort By</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="name_asc">Name: A to Z</option>
                <option value="name_desc">Name: Z to A</option>
              </select>
            </div>
          </div>
                  {loading ? (
                    <div className="col-12 d-flex justify-content-center">
                      <div
                        className="spinner-border text-warning border-1"
                        role="status"
                      >
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </div>
                  ) : products.length > 0 ? (
                    products.map((product) => (

                      <div className="col-12 col-md-3 p-2" key={product.id}>
                        <div
                          className="custom_product_card"
                        >
                          <Link
                            to={`/productdetails/${product._id}`}
                            className="product_carbx"
                          >
                            <div className="product_img position-relative">
                              <img
                                src={product.images?.[0]?.location}
                                alt={product.name}
                                className="img-fluid"
                              />
                              <div className="overlap_content">
                                {product.sold && (
                                  <div className="btn_sec">
                                    <a href="#">Sold</a>
                                  </div>
                                )}
                                <div className="icon_sec">
                                  <a
                                    style={{ cursor: "pointer" }}
                                    onClick={(e) => { e.preventDefault(); handleAddToWishlist(product) }}
                                  >
                                    <i className="far fa-heart"></i>
                                  </a>
                                </div>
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
                    <p>No products available for this category.</p>
                  )}
                </div>

              </div>
            </div>
            {/* Pagination Controls */}
            {/* {totalPages > 1 && (
              <div className="pagination-controls text-center mt-4">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="btn btn-primary me-2"
                >
                  Previous
                </button>
                <span>Page {currentPage} of {totalPages}</span>
                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage >= totalPages}
                  className="btn btn-primary ms-2"
                >
                  Next
                </button>
              </div>
            )} */}
            {finalpages > 1 && (
              <div className="pagination-wrapper d-flex justify-content-center my-4">
                <ReactPaginate
                  previousLabel={<i class="fa-solid fa-arrow-left"></i>}
                  nextLabel={<i class="fa-solid fa-arrow-right"></i>}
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
                  forcePage={currentPage - 1}
                />
              </div>
            )}

          </div>
        </div>
      </div>
      {/* <ToastContainer style={{ marginTop: "75px" }} /> */}
    </div>
  );
}
