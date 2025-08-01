
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearWishlist, getWishlist, removeFromWishlist } from "../../redux/wishlistSlice";
import { Spinner } from "react-bootstrap"; // Using React Bootstrap for the spinner
import { Link } from "react-router-dom";
import { clearwishlist } from "../../Apis/apiHandlers";
import { toast, ToastContainer } from "react-toastify";

export default function WishlistPage() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true); // state to manage loading spinner visibility
  const wishlistitems = useSelector((state) => state.wishlist.wishlist);
  // console.log("wishlist : ",wishlistitems)

  const handleClearWishlist = async () => {
    await dispatch(clearWishlist());
  };

  const loadData = async () => {
    await dispatch(getWishlist());
    setLoading(false);
  };

  useEffect(() => {

    loadData();
  }, [dispatch]);


  const handleremove = async (id) => {
    try {
      const response = await dispatch(removeFromWishlist(id));
      toast.success("Removed")
      dispatch(getWishlist()); // Refresh the wishlist after removing an item

      // loadData()
    } catch (error) {
      console.error("Error during remove action:", error);
    }
  };

  return (
    <>
      <div className="wishlist-section mt-4 mb-5">
        <div className="container">
          {/* Title Section */}
          <div className="wishlist-page-title text-center">
            <span>
              <i className="fa-solid fa-heart"></i>
            </span>
            <h2 className="mt-3">My Wishlist</h2>
          </div>


          {/* Wishlist Table */}
          <div className="wishlist-table mt-5 table-responsive">
            <div className="d-flex justify-content-end">
              <Link className="text-danger" onClick={handleClearWishlist}>
                Clear Wishlist
              </Link>
            </div>
            <table className="table table-bordered text-center">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Image</th>
                  <th>Product Name</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="text-center">
                      {/* Custom Spinner */}
                      <div className="spinner-border text-warning border-1" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </td>
                  </tr>
                ) : wishlistitems?.length > 0 ? (
                  wishlistitems.map((product, index) => (
                    <tr key={product.id}>
                      <td>{index + 1}</td>
                      <td>
                        <img
                          src={product.productId.images?.[0]?.location}
                          alt={product.productId.name}
                          style={{
                            width: "70px",
                            height: "70px",
                            objectFit: "cover",
                            borderRadius: "8px",
                          }}
                        />
                      </td>
                      <td><Link to={`/productdetails/${product.productId._id}`} className="text-decoration-none text-black">{product.productId.name}</Link></td>
                      <td>{product.productId.price}</td>
                      <td>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleremove(product.productId._id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center">
                      Your wishlist is empty.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        {/* <ToastContainer style={{ marginTop: "75px" }} /> */}
      </div>
    </>
  );
}
