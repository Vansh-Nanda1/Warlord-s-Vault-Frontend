
import { useEffect, useState } from "react";
import { getorder } from "../../Apis/apiHandlers";
import { Link } from "react-router-dom";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingDelay, setLoadingDelay] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchOrders = async (page = 1) => {
    const token = localStorage.getItem("token");
    try {
      const response = await getorder(token, page, 10);
      setOrders(response.orders);
      setTotalPages(response.totalPages || 1);

      setTimeout(() => {
        setLoading(false);
        setLoadingDelay(false);
      }, 10);
    } catch (err) {
      setError("Failed to fetch orders.");
      setLoading(false);
      setLoadingDelay(false);
    }
  };

  useEffect(() => {
    fetchOrders(currentPage);
  }, [currentPage]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const renderPaginationNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(
        <li
          key={i}
          className={`page-item ${currentPage === i ? "active" : ""}`}
        >
          <button className="page-link" onClick={() => handlePageChange(i)}>
            {i}
          </button>
        </li>
      );
    }
    return pages;
  };

  return (
    <div className="container-fluid addtocart-section mt-4 mb-5">
      <h3 className="addtocart-section-title text-center p-3">
        <span>MY ORDERS</span>
      </h3>

      {loadingDelay ? (
        <div className="d-flex justify-content-center mt-4">
          <div
            className="spinner-border text-warning border-1 mt-5"
            role="status"
          >
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : loading ? (
        <div className="d-flex justify-content-center mt-4">
          <div
            className="spinner-border text-warning border-1 mt-5"
            role="status"
          >
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : error ? (
        <p className="text-danger">You have no orders yet!</p>
      ) : (
        <div className="container-fluid mt-4">
          <div className="card p-3">
            <div className="table-responsive">
              <table className="table table-hover align-middle order_table">
                <thead className="header table-light">
                  <tr>
                    <th>Order ID</th>
                    <th>Products</th>
                    <th>Date/Time</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, index) => (
                    <tr key={index}>
                      <td>
                        <Link
                          to={`/detailorder/${order._id}`}
                          style={{ color: "black" }}
                        >
                          {order._id}
                        </Link>
                      </td>
                      <td>
                        {order.orderItems.map((item, idx) => (
                          <div key={idx}>
                            {item.productId
                              ? item.productId.name
                              : item.customizeProductId.productId?.name}
                          </div>
                        ))}
                      </td>
                      <td>
                        <Link
                          to={`/detailorder/${order._id}`}
                          style={{ textDecoration: "none" }}
                        >
                          <div style={{ fontSize: "14px" }}>
                            {new Date(order.createdAt).toLocaleDateString()}
                          </div>
                          <div
                            style={{ fontSize: "10px", letterSpacing: "2px" }}
                          >
                            {new Date(order.createdAt).toLocaleTimeString()}
                          </div>
                        </Link>
                      </td>
                      <td>
                        <Link to={`/detailorder/${order._id}`}>
                          {order.orderItems.length}
                        </Link>
                      </td>
                      <td>
                        <Link to={`/detailorder/${order._id}`}>
                          {order.totalPrice}
                        </Link>
                      </td>
                      <td className="orderstatus">
                        <Link
                          to={`/detailorder/${order._id}`}
                          className="text-center"
                        >
                          <button
                            className="text-center"
                            style={{
                              backgroundColor:
                                order.status === "completed"
                                  ? "green"
                                  : order.status === "failed"
                                    ? "red"
                                    : order.status === "cancelled"
                                      ? "red"
                                      : "#fec107",
                              color: "white",
                              border: "none",
                              padding: "5px 10px",
                              borderRadius: "3px",
                              cursor: "pointer",
                            }}
                          >
                            {order.status.charAt(0).toUpperCase() +
                              order.status.slice(1)}
                          </button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="row order_cards px-2">
              {orders.map((order, index) => (
                <div className="col-12 p-3 my-2 order_custom_cards" key={index}>
                  <h6>Order ID</h6>
                  <span><Link
                    to={`/detailorder/${order._id}`}
                    style={{ color: "var(--primary-color)" }}
                  >
                    {order._id}
                  </Link></span>
                  <hr />
                  <h6>Products</h6>
                  <span>{order.orderItems.map((item, idx) => (
                    <div key={idx}>
                      {item.productId
                        ? item.productId.name
                        : item.customizeProductId.productId
                          ?.name}
                    </div>
                  ))}</span>
                  <hr />
                  <h6>Date/Time</h6>
                  <span><Link
                    to={`/detailorder/${order._id}`}
                    style={{ textDecoration: "none" }}
                  >
                    <div style={{ fontSize: "14px" }}>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                    <div
                      style={{ fontSize: "10px", letterSpacing: "2px" }}
                    >
                      {new Date(order.createdAt).toLocaleTimeString()}
                    </div>
                  </Link></span>
                  <hr />
                  <h6>Items</h6>
                  <span><Link to={`/detailorder/${order._id}`}>
                    {order.orderItems.length}
                  </Link></span>
                  <hr />
                  <h6>Total</h6>
                  <span><Link to={`/detailorder/${order._id}`}>
                    {order.totalPrice}
                  </Link></span>
                  <hr />
                  <h6>Status</h6>
                  <span className="orderstatus"><Link
                    to={`/detailorder/${order._id}`}
                    className="text-center"
                  >
                    <button
                      className="text-center"
                      style={{
                        backgroundColor:
                          order.status === "completed"
                            ? "green"
                            : order.status === "failed"
                              ? "yellow"
                              : order.status === "cancelled"
                                ? "red"
                                : "gray",
                        color: "white",
                        border: "none",
                        padding: "5px 10px",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                    >
                      {order.status.charAt(0).toUpperCase() +
                        order.status.slice(1)}
                    </button>
                  </Link></span>
                </div>
              ))}

            </div>

            {/* Numbered Pagination */}
            <nav aria-label="Page navigation">
              <ul className="pagination justify-content-center mt-3">
                <li
                  className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
                >
                  <button
                    className="page-link first_pg_btn"
                    onClick={() => handlePageChange(1)}
                  >
                    First
                  </button>
                </li>
                <li
                  className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
                >
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(currentPage - 1)}
                  >
                    Previous
                  </button>
                </li>

                {renderPaginationNumbers()}

                <li
                  className={`page-item ${currentPage === totalPages ? "disabled" : ""
                    }`}
                >
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(currentPage + 1)}
                  >
                    Next
                  </button>
                </li>
                <li
                  className={`page-item ${currentPage === totalPages ? "disabled" : ""
                    }`}
                >
                  <button
                    className="page-link last_pg_btn"
                    onClick={() => handlePageChange(totalPages)}
                  >
                    Last
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
