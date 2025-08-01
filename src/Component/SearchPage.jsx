
import { useState, useCallback, useEffect } from "react";
import { debounce } from "lodash";
import { allproducts, searchitems } from "../Apis/apiHandlers";
import { Link, useNavigate } from "react-router-dom";
import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";
import { addtoCartAPI } from "../redux/cartSlice";
import { addToWishlist } from "../redux/wishlistSlice";
import { toast, ToastContainer } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import img from "/assets/product-img/product-card.webp";
import ReactPaginate from 'react-paginate';

const SearchPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector(state => state.user);
  const [finalpages, setFinalpages] = useState(1);

  const [loading, setLoading] = useState(false);
  const [searchProduct, setSearchProduct] = useState([]);
  const [error, setError] = useState(null);
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchKey, setSearchKey] = useState("");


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


  const handlePageChangesearch = ({ selected }) => {
    // if (selected+1 > curr) {
    //   setPage(selected+1);
    //   console.log("next");
    // } else if (selected + 1 < curr) {
    //   setPage(selected+1)
    //   console.log("previous");
    // }
    setCurrentPage(selected + 1);

    debouncedSearch(searchKey, selected + 1);
    // setCurrentPage(selected + 1);
    window.scrollTo({ top: 250, behavior: "smooth" });
  };

  const handleAddToCart = (product) => {
    if (!isAuthenticated) {
      toast.error("Please login to add items to the cart!");
      navigate("/login");
      return;
    }
    const payload = { products: [{ productId: product._id, quantity: 1 }] };
    dispatch(addtoCartAPI(payload));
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

  const fetchProducts = async (page = 1, limit = 12) => {
    setLoading(true);
    try {
      let nonSoldProducts = [];
      let currentPage = page;
      let totalPages = 1; // Initialize totalPages
      const data = await allproducts(currentPage, limit);
      // console.log(data);
      setProducts(data.products); // Ensure exactly 9 products are shown
      setTotalPages(data.totalPages);


      // old code

      // Keep fetching until we get at least 9 non-sold products
      // while (nonSoldProducts.length < limit) {
      //   const data = await allproducts(currentPage, limit);
      //   if (!data?.products.length) break; // Stop if no more products available

      //   const filteredProducts = data.products.filter((product) => !product.sold);
      //   nonSoldProducts = [...nonSoldProducts, ...filteredProducts];

      //   totalPages = data.totalPages; // Update total pages from response

      //   if (data.products.length < limit) break; // Stop if no more products left
      //   currentPage++; // Fetch next page if needed
      // }

      // setProducts(nonSoldProducts.slice(0, limit)); // Ensure exactly 9 products are shown
      // setTotalPages(totalPages); // Now totalPages is properly defined
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };


  const fetchSearchResults = async (key, page = 1, limit = 12) => {

    if (!key.trim()) {

      setSearchProduct([]);

      setTotalPages(1);

      return;

    }



    setLoading(true);

    setError(null);

    try {

      const response = await searchitems(key, page, limit);
      setSearchProduct(response?.products || []);

      setTotalPages(response?.totalPages || 1);

    } catch (error) {

      console.error("Search failed:", error);

      setError("Failed to fetch search results.");

    }

    setLoading(false);

  };

  const debouncedSearch = useCallback(debounce((key, page = 1) => fetchSearchResults(key, page), 300), []);


  const handleSearch = (e) => {

    const value = e.target.value;

    setSearchKey(value);

    setCurrentPage(1);

    debouncedSearch(value, 1);

  };


  useEffect(() => {

    if (!searchKey.trim()) {
      fetchProducts(currentPage);
    }

  }, [currentPage, searchKey]);


  const renderProductCard = (product) => {
    // Check if the product belongs to the specific parentCategory
    const productPage =
      product.parentCategory === "67caac91564f3d23758248c6"
        ? `/customdetailedpage/${product._id}`
        : `/productdetails/${product._id}`;

    return (
      <div className="col-12 col-md-3 p-2">
        <div key={product._id} className="custom_product_card">
          <Link to={productPage} className="product_carbx">
            <div className="product_img position-relative">
              <img
                src={product.images?.[0]?.location || img}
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
                {product.sold && <div className="btn_sec"><a href="#">Sold</a></div>}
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

    );
  };

  return (
    <div id="search" className="container-fluid bg-light py-4">
      <h2 className="text-center mb-4">Search Products</h2>

      <div className="input-group mb-4 px-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search for products..."
          value={searchKey}
          onChange={handleSearch}
        />
        <button className="btn btn-warning" type="button">
          Search
        </button>
      </div>

      {loading && (
        <div className="col-12 d-flex justify-content-center">
          <div className="spinner-border text-warning border-1" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {error && <p className="text-danger text-center">{error}</p>}

      <div className="product_main categoriesproducts-section">
        <div className="product_card3">
          <div
            className="row mx-2"
            style={{ display: "flex", justifyContent: "space-around" }}
          >
            {!loading &&
              (searchProduct.length > 0 ? searchProduct : products)
                .map(renderProductCard)}
          </div>
        </div>
      </div>

      {/* Pagination - only show if no search and there are multiple pages */}
      {!loading && searchProduct.length === 0 && totalPages > 1 && (
        // <div className="pagination-controls text-center mt-4">
        //   <button
        //     onClick={() => {
        //       setTimeout(() => {
        //         window.scrollTo({ top: 0, behavior: "smooth" });
        //       }, 10);
        //       setCurrentPage((prev) => Math.max(prev - 1, 1));
        //     }}
        //     disabled={currentPage === 1}
        //     className="btn btn-primary me-2"
        //   >
        //     Previous
        //   </button>

        //   <span>
        //     Page {currentPage} of {totalPages}
        //   </span>

        //   <button
        //     onClick={() => {
        //       setTimeout(() => {
        //         window.scrollTo({ top: 0, behavior: "smooth" });
        //       }, 10);
        //       setCurrentPage((prev) => Math.min(prev + 1, totalPages));
        //     }}
        //     disabled={currentPage >= totalPages}
        //     className="btn btn-primary ms-2"
        //   >
        //     Next
        //   </button>
        // </div>


        <div className="pagination-wrapper d-flex justify-content-center my-4">
          <ReactPaginate
            previousLabel={<i class="fa-solid fa-arrow-left"></i>}
            nextLabel={<i class="fa-solid fa-arrow-right"></i>}
            breakLabel={"..."}
            pageCount={totalPages}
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


      {!loading && searchProduct.length > 0 && totalPages > 1 && (

        // <div className="pagination-controls text-center mt-4">

        //   <button

        //     onClick={() => {

        //       setCurrentPage((prev) => Math.max(prev - 1, 1));

        //       debouncedSearch(searchKey, Math.max(currentPage - 1, 1));

        //     }}

        //     disabled={currentPage === 1}

        //     className="btn btn-primary me-2"

        //   >

        //     Previous

        //   </button>



        //   <span>

        //     Page {currentPage} of {totalPages}

        //   </span>



        //   <button

        //     onClick={() => {

        //       setCurrentPage((prev) => Math.min(prev + 1, totalPages));

        //       debouncedSearch(searchKey, Math.min(currentPage + 1, totalPages));

        //     }}

        //     disabled={currentPage >= totalPages}

        //     className="btn btn-primary ms-2"

        //   >

        //     Next

        //   </button>

        // </div>

        <div className="pagination-wrapper d-flex justify-content-center my-4">
          <ReactPaginate
            previousLabel={<i class="fa-solid fa-arrow-left"></i>}
            nextLabel={<i class="fa-solid fa-arrow-right"></i>}
            breakLabel={"..."}
            pageCount={totalPages}
            marginPagesDisplayed={2}
            pageRangeDisplayed={3}
            onPageChange={handlePageChangesearch}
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


      {/* <ToastContainer style={{ marginTop: "75px" }} /> */}
    </div>
  );
};

export default SearchPage;
