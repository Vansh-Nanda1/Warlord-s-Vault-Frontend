
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { createpayemt, getaddress } from "../../Apis/apiHandlers";
import AddressModal from "../PopupModal/AddressModel";

function MedalPayment() {
  const location = useLocation();
  const [paymentData, setPaymentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState(null);
  const [error, setError] = useState(null);
  const [addressLoading, setAddressLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      if (location.state) {
        setPaymentData(location.state);
      }
      setLoading(false);
    }, 1000);
  }, [location.state]);

  useEffect(() => {
    const fetchAddress = async () => {
      const token = localStorage.getItem("token")
      try {
        const response = await getaddress(token);
        setAddress(response.address);
      } catch (err) {
        setError(`Failed to fetch address: ${err.message}`);
      } finally {
        setAddressLoading(false);
      }
    };
    fetchAddress();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "100vh" , color:"var(--primary-color)"}}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!paymentData) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
        <h4 className="text-danger">No payment data found.</h4>
      </div>
    );
  }




    const handlePay = async (id) => {
        const payload = {
          type: "medal",
        };
    
        // console.log("Medal ID:", medalId);
        const token = localStorage.getItem("token")
        try {
          const response = await createpayemt(payload, id, token);
          // console.log("Payment Response:", response);
    
          // Check if approvalLink exists
          if (response?.approvalLink) {
            window.location.href = response.approvalLink;
          } else {
            // console.error("Approval link not found in response:", response);
          }
        } catch (error) {
          console.error(
            "Error creating payment:",
            error.response ? error.response.data : error
          );
        }
      };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4" style={{ color: "var(--primary-color)" }}>
        Medal Payment Details
      </h2>

      {/* Medal Information */}
      <div className="card shadow p-4 mb-4">
        <h4 className="" style={{color:"var(--primary-color)"}}>Medal Information</h4>
        <ul className="list-group">
          {paymentData.medals?.map((medal) => (
            <li key={medal._id} className="list-group-item">
              <strong>Name:</strong> {medal.name} <br />
              <strong>Clasps:</strong> {medal.clasps.join(", ")}
            </li>
          ))}
        </ul>
      </div>

      {/* Order Details */}
      <div className="card shadow p-4">
        <h4 className="" style={{color:"var(--primary-color)"}}>Order Details</h4>
        <table className="table table-bordered">
          <tbody>
            {[
              ["Mounting Style", paymentData.mountingStyle],
              ["Number of Medals", paymentData.numberOfMedals],
              ["Include Ribbon Bar", paymentData.includeRibbonBar ? "Yes" : "No"],
              ["Medal Type", paymentData.medalType],
              ["Set of Miniature Medals", paymentData.setOfMiniature],
              ["Set of Medals", paymentData.setOfMedal],
              ["Ribbon Bar Quantity", paymentData.ribbonBarQuantity],
              ["Ribbon Bar Set", paymentData.ribbonBarSet],
              ["Total Price", `$ ${paymentData.totalPrice}`]
            ].map(([label, value], index) => (
              <tr key={index}>
                <td><strong>{label}:</strong></td>
                <td className={label === "Total Price" ? "text-success fw-bold" : ""}>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Shipping Address */}
      <div className="order-btn text-start mt-5 mb-3">
        <h3>Shipping Address:</h3>
        {addressLoading ? (
          <div className="d-flex justify-content-center">
            <div className="spinner-border text-warning border-1" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : address ? (
          <>
          <div className="card p-3 shadow mt-2">
            <p><strong>Address:</strong> {address.address}</p>
            <p><strong>Country:</strong> {address.country}</p>
            <p><strong>Phone No:</strong> {address.phoneNo}</p>
            <p><strong>PinCode:</strong> {address.pinCode}</p>
            <p><strong>State:</strong> {address.state}</p>
            <p><strong>Suburb:</strong> {address.suburb}</p>
          </div>
          <div className="mt-5">
            <Link className="btn btn-primary w-100" onClick={() => handlePay(paymentData._id)}>
              Proceed To Pay
            </Link>
          </div>
          </>
        ) : (
          <div className="address-btn mt-2">
            <p className="text-danger">You have to first save the Address</p>
            <a href="#" data-bs-toggle="modal" data-bs-target="#exampleModal">
              <i className="fa-solid fa-location-crosshairs"></i> Add Address
            </a>
          </div>
        )}
      </div>

      {/* Address Modal */}
      <AddressModal />
    </div>
  );
}

export default MedalPayment;
