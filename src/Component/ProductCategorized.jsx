
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { categoryIdProducts } from "../Apis/apiHandlers";
import { addtoCartAPI } from "../redux/cartSlice";
import { addToWishlist } from "../redux/wishlistSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import { getallWishlist } from "../Apis/apiHandlers";

import ReactPaginate from 'react-paginate';


function ProductCategorized() {

  const [showSuccessAlert, setShowsuccessAlert] = useState(false);
  const [showErrorAlert, setShowerrorAlert] = useState(false);
  const [message, setMessage] = useState("Product Added SuccessFully");


  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(true);
  // const [loading2, setLoading2] = useState(true);
  const [curr, setCurr] = useState(1);
  const location = useLocation();
  const [titleName, setTitlename] = useState();
  const [sortBy, setSortBy] = useState("");


  const [page, setPage] = useState(1);
  const [finalpages, setFinalpages] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 12;


  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.user);
  const wishlistitems = useSelector((state) => state.wishlist.wishlist);



  useEffect(() => {
    const fetchProductsByCategory = async () => {
      setLoading(true);
      let nonSoldProducts = [];
      let currPage = page;
      let totalNonSoldCount = 0;

      try {
        const responseFirstPage = await categoryIdProducts(id, page, limit, sortBy);
        setTitlename(responseFirstPage.products[0].category.name)
        setFinalpages(responseFirstPage.totalPages);
        setCurr(responseFirstPage.currentPage);
        setProducts(responseFirstPage.products);


        // setProducts(nonSoldProducts.slice(0, limit));

        setTotalPages(Math.ceil(totalNonSoldCount / limit));
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setTotalPages(1);
      }
      setLoading(false);
    };

    // fetchWishlistItems();
    fetchProductsByCategory();
  }, [id, page, sortBy]);


  // for wishlist logic
  // const fetchWishlistItems = async () => {
  // const token = localStorage.getItem("token");
  // const wishlistresponse = await getallWishlist(token);
  //   for (let i = 0; i < (wishlistresponse.data.totalItems); i++) {
  //     console.log("running");
  //     setWishlistArray(prev => [...prev, wishlistresponse.data.products[i]._id])
  //   }
  //   console.log(wishlistArray);
  // }

  // const fetchWishlistItems = async () => {

  //   const allIds = wishlistresponse.data.products.map(item => item._id);
  //   setWishlistArray(allIds); 
  //   console.log(wishlistArray);
  //   setLoading2(false);
  // };


  const handlePageChange = ({ selected }) => {
    // if (selected+1 > curr) {
    //   setPage(selected+1);
    //   console.log("next");
    // } else if (selected + 1 < curr) {
    //   setPage(selected+1)
    //   console.log("previous");
    // }
    setPage(selected + 1);
    // console.log(selected);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };


  const handleAddToWishlist = async (product) => {
    if (!isAuthenticated) {
      toast.error("Please login to add items to the wishlist!");
      navigate("/login");
      return;
    }
    const resultAction = await dispatch(addToWishlist(product));
    if (!('error' in resultAction)) {
      setMessage("Product Added Successfully")
      setShowsuccessAlert(true)
      setTimeout(() => {
        setShowsuccessAlert(false);
      }, 3000);
    } else {
      setMessage("Product Already in your Wishlist")
      setShowerrorAlert(true)
      setTimeout(() => {
        setShowerrorAlert(false);
      }, 3000);
    }
    // dispatch(addToWishlist(product));
    // toast.success("Product added to your wishlist !!!");
  };



  return (
    <div className="container-fluid product_main categoriesproducts-section">
      {/* <ToastContainer position="top-right" autoClose={3000} /> */}
      <div className="product_card3 mt-4">
        <div className="row px-2 position-relative">
          <h4 className="text-center mb-2">{titleName}</h4>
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
          <div className="customAlertmessage">
            <div className={showSuccessAlert ? "alert alert-success customAlertboxshow" : "alert alert-success customAlertboxhide"} role="alert">
              {message}
            </div>
            <div className={showErrorAlert ? "alert alert-danger customAlertboxshow" : "alert alert-danger customAlertboxhide"} role="alert">
              {message}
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
              <div className="col-12 col-md-3 p-2" key={product._id}>
                <div className="custom_product_card position-relative">
                  <Link
                    to={
                      product.parentCategory === "67caac91564f3d23758248c6"
                        ? `/customdetailedpage/${product._id}`
                        : `/productdetails/${product._id}`
                    }
                    className="product_carbx h-100"
                  >
                    <div className="product_img">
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
                          <a
                            onClick={(e) => {
                              e.preventDefault();
                              handleAddToWishlist(product);
                            }}
                          >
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
                    {product.discountPrice !== 0 && ('discountPrice' in product) && product.discountPrice !== null ? (
                      <div className="price">
                        <span>$ {product.discountPrice}</span>
                        <span className="customCardsdel"><del>$ {product.price}</del></span>
                      </div>
                    ) : (
                      <div className="price">
                        <span>$ {product.price}</span>
                        {/* <span className="customCardsdel"><del>{product.discountedPrice} </del></span> */}
                      </div>
                    )}
                  </Link>
                </div>
              </div>
            ))
          ) : (

            <div
              className="alert alert-danger text-center"
              role="alert"
            >
              No Product Available For This Category
            </div>
          )}
        </div>
      </div>
      {/* Pagination Controls */}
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
            forcePage={page - 1}
          />
        </div>
      )}
    </div>
  );
}

export default ProductCategorized;
