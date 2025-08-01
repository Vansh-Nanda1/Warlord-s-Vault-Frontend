
import { useEffect, useState } from "react";
import { cancelorder, specificorder } from "../../Apis/apiHandlers";
import { Link, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import img from "/assets/medal/medal2.webp";

function SpecificOrder() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingDelay, setLoadingDelay] = useState(true);
  const [error, setError] = useState(null);
  const [reason, setReason] = useState();

  useEffect(() => {
    const fetchOrder = async () => {
      const token = localStorage.getItem("token");
      try {
        const response = await specificorder(id, token);
        // console.log("specificorder :", response);
        setOrder(response.order);
      } catch (err) {
        setError("Failed to fetch order details: ", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();

    const timer = setTimeout(() => {
      setLoadingDelay(false);
    }, 10);

    return () => clearTimeout(timer);
  }, [id]);

  const handleCancel = async (orderId) => {
    if (!reason.trim()) {
      alert("Please enter a reason for cancellation.");
      return;
    }
    const token = localStorage.getItem("token");
    try {
      await cancelorder(orderId, reason, token);
      // alert("Order cancelled successfully.");
      toast.success("Order cancelled successfully.")
      setTimeout(()=>{
        window.location.reload();
      },1000)
    } catch (err) {
      alert("Failed to cancel order. Please try again.", err);
    }
  };

  return (
    <div className="container mt-4 specific-order">
      <h3 className="specific-order-title text-center p-3">
        <span>MY ORDERS</span>
      </h3>

      {/* Loading Spinner */}
      {loadingDelay || loading ? (
        <div className="d-flex justify-content-center">
          <div
            className="spinner-border text-warning border-1 mt-5"
            role="status"
          >
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : order ? (
        <>
          {/* Order ID & Status */}
          <div className="custom_box mt-3">
            <p>
              <strong>Order ID:</strong> {order._id}
            </p>
            <p>
              <strong>Status:</strong>
              <span
                className={`fw-bold ms-2 text-${order.status === "completed"
                  ? "success"
                  : order.status === "failed"
                    ? "danger"
                    : order.status === "cancelled"
                      ? "warning"
                      : "dark"
                  }`}
              >
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </span>
            </p>
          </div>


          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="header table-light">
                <tr>
                  <th>Product Image</th>
                  <th>Product Name</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Quantity</th>
                </tr>
              </thead>
              <tbody>
                {order.orderItems?.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <img
                        src={
                          item.productId?.images?.[0]?.location ||
                          item.customizeProductId.productId
                            ?.images?.[0]?.location || img
                        }
                        alt={item.productId?.name || item.customizeProductId?.name || "Medal"}
                        className="img-fluid rounded"
                        style={{ maxWidth: "100px", height: "auto" }}
                      />
                    </td>
                    <td>
                      {item.productId ? (
                        <Link
                          to={`/productdetails/${item.productId._id}`}
                          className="text-black"
                        >
                          <span>{item.productId.name}</span>
                        </Link>
                      ) : item.customizeProductId ? (
                        <Link
                          to={`/customdetailedpage/${item.customizeProductId.productId._id}`}
                          className="text-black"
                        >
                          <span>{item.customizeProductId.productId.name}</span>
                        </Link>
                      ) : (
                        <>
                          <span>Medal Style: {item.mountingStyle}</span>
                          <br />
                          <span>Medal Type: {item.medalType}</span>
                        </>
                      )}
                    </td>
                    <td>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td>
                      $
                      {item.productId
                        ? item.productId.price
                        : item.customizeProductId.totalPrice}
                    </td>
                    <td>
                      {item.productId
                        ? item.quantity
                        : item.quantity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Price & Shipping Details & cancel button Section */}
          <div className="row mt-4">
            {/* Price Details */}
            <div className="col-lg-4 mb-3">
              <div className="p-3 border rounded">
                <h4 style={{ color: "var(--primary-color)" }}>Price Details</h4>
                <div className="d-flex justify-content-between mt-2">
                  <p>Item Price ({order.orderItems.length})</p>
                  <p>${order.itemsPrice}</p>
                </div>
                <div className="d-flex justify-content-between mt-2">
                  <p>Shipping Price</p>
                  <p>+${order.shippingPrice}</p>
                </div>
                <div className="d-flex justify-content-between mt-2">
                  <p>Discount Price</p>
                  <p>-${order.discountPrice}</p>
                </div>
                <hr />
                <div className="d-flex justify-content-between fw-bold">
                  <p>Total Price</p>
                  <p>${order.totalPrice}</p>
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="col-lg-4 mb-3">
              <div className="p-3 border rounded">
                <h4 style={{ color: "var(--primary-color)" }}>
                  Shipping Address
                </h4>
                <p>
                  <strong>Address:</strong> {order.shippingInfo.address}
                </p>
                <p>
                  <strong>Country:</strong> {order.shippingInfo.country}
                </p>
                <p>
                  <strong>State:</strong> {order.shippingInfo.state}
                </p>
                <p>
                  <strong>Suburb:</strong> {order.shippingInfo.suburb}
                </p>
                <p>
                  <strong>Pin Code:</strong> {order.shippingInfo.pinCode}
                </p>
                <p>
                  <strong>Phone:</strong> {order.shippingInfo.phoneNo}
                </p>
              </div>
            </div>

            {/* Cancel Order Section */}
            {order.status === "completed" && (
              <div className="col-lg-4 mb-3 d-flex align-items-end">
                <div className="p-3 border rounded">
                  <h4 className="text-danger">Cancel Order</h4>
                  <input
                    type="text"
                    placeholder="Enter Reason to Cancel"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="form-control mb-2"
                  />
                  <button
                    className="btn btn-danger w-100"
                    onClick={() => handleCancel(order._id)}
                  >
                    Cancel Order
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      ) : (
        <p className="text-center mt-3">No order details found.</p>
      )}
      {/* <ToastContainer/> */}
    </div>
  );
}

export default SpecificOrder;
