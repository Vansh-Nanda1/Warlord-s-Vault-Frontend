import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import AddressModal from "../PopupModal/AddressModel";
import { Link, useLocation, useParams } from "react-router-dom";
import { createpayemt, getaddress } from "../../Apis/apiHandlers";

export const Checkout = () => {
  const paramid = useParams()
  const cartitems = useSelector((state) => state.cart.cart);
  const deliveryCharges =
    useSelector((state) => state.cart.deliveryCharges) || 50;
  const [quantities, setQuantities] = useState({});
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const fetchAddress = async () => {
    const token = localStorage.getItem("token");  
    try {
      if (!token) throw new Error("Token not found");
      const response = await getaddress(token);
      console.log("Address response:", response.address);
      setAddress(response.address);
    } catch (err) {
      setError("Failed to fetch address : ", err);
    } finally {
      setLoading(false);
    }
  };

const location = useLocation();
const params = useParams();
const type = location.state?.type || "medal";
const checkoutresponse = location.state?.response
// console.log("checkoutresponse : ",checkoutresponse.order.discountPrice) 
// console.log("checkoutresponse : ",checkoutresponse.order.shippingPrice)
// console.log("checkoutresponse : ",checkoutresponse.order.totalPrice)
const discount = parseFloat(checkoutresponse.order.discountPrice).toFixed(2);
const shipping = parseFloat(checkoutresponse.order.shippingPrice).toFixed(2);
const totalprice = parseFloat(checkoutresponse.order.totalPrice).toFixed(2);
// console.log(discount, shipping, totalprice)
// console.log(parseFloat(totalprice+shipping))

// console.log("type : ",type)

useEffect(() => {
  // console.log("Received type:", type);
  // console.log("Order ID:", params.id); 
}, [location, params.id]);

const handleProceedToPay = async () => {
  // console.log(type)
  const payload = {
    type: type
  };

  try {
    const token = localStorage.getItem("token");  // Fetch token at runtime
    if (!token) throw new Error("Token not found");

    const response = await createpayemt(payload, params.id, token);  

    // console.log("Payment Response:", response);

    setTimeout(() => {
        window.location.href = response.approvalLink;  // Redirect to approval link
    }, 10);
} catch (error) {
    console.error("Error creating payment:", error);
};
}

  useEffect(() => {
    if (cartitems?.products) {
      const initialQuantities = cartitems?.products?.reduce((acc, product) => {
        acc[product.productId] = product.quantity || 1;
        return acc;
      }, {});
      setQuantities(initialQuantities);
    }
    fetchAddress();
  }, [cartitems?.products]);

  if (loading) {
    return (
      <div className="col-12 d-flex justify-content-center">
        <div className="spinner-border text-warning border-1" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }
  if (error) return <p>{error}</p>;

  return (
    <>
      <div className="addtocart-section mt-5 mb-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-7">
              <div className="card-product-list-box">
                <div className="card-product-list-box-little d-flex justify-content-between">
                  <h5 className="m-0">Order list</h5>
                  
                </div>
                <div className="card-product-list-scroll-box">
                  {cartitems?.products?.length > 0 ? (
                    cartitems?.products?.map((product) => (
                      <div
                        className="card-product-main d-flex align-items-center"
                        key={product.productId}
                      >
                        <div className="product-img">
                          <img
                            src={
                              product.images?.[0]?.location
                            }
                            alt={product.name}
                          />
                        </div>
                        <div className="name-info">
                          <Link to={`/productdetails/${product.productId}`}>{product.name}</Link>
                          {/* <div className="name-info-amount mt-2">
                            <p className="m-0">Amount: ${product.price}</p>
                          </div> */}
                          <div className="name-info-amount mt-2">
  <p className="m-0">
    Amount:{" "}
    {product.discountPrice > 0 ? (
      <>
        <del>${product.price}</del> ${product.discountPrice}
      </>
    ) : (
      <>${product.price}</>
    )}
  </p>
  <p className="m-0">Shipping Price: ${product.shippingPrice}</p>
</div>
                          <div className="name-info-btn mb-3 mt-2 d-flex gap-5">
                            <p className="m-0">Quantity: {product.quantity}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p></p>
                  )}
                </div>
                <div className="card-product-list-scroll-box">
                  {cartitems?.medals?.map((medal, index) => (
                    <div
                    className="card-product-main d-flex align-items-center"
                    key={medal.medalId}
                  >
                    {/* <div className="product-img">
                      <img src={product.image} alt={product.name} />
                    </div> */}
                    <div className="name-info">
                      <a href="#">{medal.mountingStyle}</a>
                      <div className="name-info-amount mt-2 d-flex gap-5">
                        <div>
                          <p>Ribbon Quantity : {medal.ribbonBarQuantity}</p>

                          <div>
                            {medal.medals?.map((medalType, index) => (
                              <div key={index}>
                                <p>Medal : {medalType.name}</p>
                                <p>Clasps : {medalType.clasps.join(", ")}</p> {/* Properly formats clasps as a string */}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p>Medal Type : {medal.medalType}</p>
                          <p>Set of Miniature : {medal.setOfMiniature}</p>
                          <p>Set of Medal : {medal.setOfMedal}</p>
                          <p>Ribbon Bar Set : {medal.ribbonBarSet}</p>
                        </div>
                        <p className="m-0">
    Amount:{" "}
    {medal.discountPrice > 0 ? (
      <>
        <del>${medal.price}</del> ${medal.discountPrice}
      </>
    ) : (
      <>${medal.price}</>
    )}
  </p>
  <p className="m-0">Shipping Price: ${medal.shippingPrice}</p>
                      </div>
                      <div className="name-info-btn mb-3 mt-2 d-flex gap-5">
                        <div className="update-quantity d-flex align-items-center gap-2">
                          
                        </div>
                      </div>
                    </div>
                  </div>
                  ))}
                </div>
                <div className="card-product-list-scroll-box">
                  {cartitems?.customizedProducts?.map((customizedProducts, index) => (
                    <div
                    className="card-product-main d-flex align-items-center"
                    key={customizedProducts.customizeProductId}
                  >
                    <div className="product-img">
                          <img src={customizedProducts.images?.[0]?.location} alt={customizedProducts.name} />
                        </div>
                    <div className="name-info">
                      <a href="#">{customizedProducts.productName}</a>
                      <div className="name-info-amount mt-2 d-flex gap-5">
                      <div>
                        <p>Mounting : {customizedProducts.mounting ? "Yes" : "No"}</p>
                        {customizedProducts.maxBarQuantity > 0 && (
                          <p>Bar Quantity : {customizedProducts.maxBarQuantity}</p>
                        )}
                        {customizedProducts.clasps?.length > 0 && (
                          <p>Clasps : {customizedProducts.clasps.join(", ")}</p>
                        )}
                        <p>Quantity : {customizedProducts.quantity}</p>
                      </div>
                
                      <div>
                          <p className="m-0">Product Price: ${customizedProducts.productPrice}</p>
                          {customizedProducts.clasps?.length > 0 && (
                            <p>Clasps Price: ${customizedProducts.clasps?.length * 10}</p>
                          )}
                          {customizedProducts.maxBarQuantity > 0 && (
                            <p>Bar Price : ${customizedProducts.maxBarQuantity*10}</p>
                          )}
                          {customizedProducts.mounting ? <p>Mounting Price : $35</p> : <></>}
                          <p className="m-0">
    Amount:{" "}
    {customizedProducts.discountPrice > 0 ? (
      <>
        <del>${customizedProducts.totalPrice}</del> ${customizedProducts.discountPrice}
      </>
    ) : (
      <>${customizedProducts.totalPrice}</>
    )}
  </p>
  <p className="m-0">Shipping Price: ${customizedProducts.shippingPrice || 0}</p>                        </div>
                      </div>
                      <div className="name-info-btn mb-3 mt-2 d-flex gap-5">
                        <div className="update-quantity d-flex align-items-center gap-2">
                          
                        </div>
                        
                      </div>
                    </div>
                  </div>
                  ))}
                </div>
                <div className="order-btn text-start mt-2 mb-3 me-4">
                  {/* <h4>Address Details</h4> */}
                  {address ? (
                    <div>
                      <h3 className="mt-4">Shipping Address:</h3>
                      <p>Address : {address.address}</p>
                      <p>Country : {address.country}</p>
                      <p>Phone No : {address.phoneNo}</p>
                      <p>PinCode : {address.pinCode}</p>
                      <p>State : {address.state}</p>
                      <p>Suburb : {address.suburb}</p>
                    </div>
                  ) : (
                    <p>No address found.</p>
                  )}
                </div>
              </div>
            </div>
            {/* <div className="col-lg-5 mt-sm-4 mt-md-4 mt-lg-0">
              <div className="addtocart-section-payment-box">
                <div className="addtocart-payment-box">
                  <h4>Price details</h4>
                </div>
                <div className="main-payment-box">
                  <div className="addtocart-payment-price mt-3 d-flex justify-content-between">
                    <h6>Price ({(cartitems?.products?.length)+(cartitems?.medals?.length)+(cartitems?.customizedProducts?.length)} items)</h6>
                    <p>
                    $
                    {cartitems.totalPrice.toFixed(2)}
                    </p>
                  </div>
                  
                  <div className="addtocart-payment-price mt-1 d-flex justify-content-between">
                    <h6>Delivery Charges</h6>
                    <p>
                      {deliveryCharges > 0 ? `$${shipping}` : "Free"}
                    </p>
                  </div>
                  <div className="total-payment d-flex justify-content-between">
                    <h5>Total Amount</h5>
                    <h5>
                    $
                        {totalprice}
                        
                    </h5>
                  </div>
                  
                </div>
              </div>
              <div className="safe-payment-alert d-flex align-items-center">
                <span className="me-3">
                  <i className="fa-solid fa-shield-heart"></i>
                </span>
                <h5>
                  Safe and Secure Payments. Easy returns. 100% Authentic
                  products.
                </h5>
              </div>
              <div>
                <button className="btn btn-primary w-100" onClick={handleProceedToPay}>Proceed to Pay</button>
              </div>
            </div> */}


{(cartitems?.products?.length > 0 || cartitems?.medals?.length > 0 || cartitems?.customizedProducts?.length > 0) ? (() => {
  const allProducts = [...(cartitems.products || []), ...(cartitems.medals || [])];
  const customizedProducts = cartitems.customizedProducts || [];

  let totalItems = allProducts.length + customizedProducts.length;

  let subtotal = 0;
  let shippingTotal = 0;
  let finalTotalPrice = 0;

  allProducts.forEach(item => {
    const effectivePrice = item.discountPrice > 0 ? item.discountPrice : item.price;
    finalTotalPrice += item.price * (item.quantity)
    subtotal += effectivePrice * (item.quantity);
    shippingTotal += item.shippingPrice * (item.quantity) || 0;
    // console.log("shippingTotal : ",shippingTotal)
  });

  customizedProducts.forEach(item => {
    subtotal += item.totalPrice || (item.productPrice * (item.quantity || 1));
    finalTotalPrice += item.totalPrice * (item.quantity)
    shippingTotal += item.shippingPrice * (item.quantity) || 0;
  });

  // Add global shipping if needed (can remove if per-product shipping used)
  // shippingTotal += cartitems.shippingPrice || 0;

  const grandTotal = subtotal + shippingTotal;

  return (
    <div className="col-lg-5 mt-sm-4 mt-md-4 mt-lg-0">
      <div className="addtocart-section-payment-box">
        <div className="addtocart-payment-box">
          <h4>Price details</h4>
        </div>
        <div className="main-payment-box">
          <div className="addtocart-payment-price mt-3 d-flex justify-content-between">
            <h6>Price ({totalItems} items)</h6>
            <p>${subtotal.toFixed(2)}</p>
          </div>
          <div className="addtocart-payment-price mt-3 d-flex justify-content-between">
            <h6>Shipping Price</h6>
            <p>${shippingTotal.toFixed(2)}</p>
          </div>
          <div className="total-payment d-flex justify-content-between">
            <h5>Total Amount</h5>
            <h5>${grandTotal.toFixed(2)}</h5>
          </div>
        </div>
      </div>
      <div className="safe-payment-alert d-flex align-items-center">
        <span className="me-3">
          <i className="fa-solid fa-shield-heart"></i>
        </span>
        <h5>
          Safe and Secure Payments. Easy returns. 100% Authentic products.
        </h5>
      </div>
      <div>
                <button className="btn btn-primary w-100" onClick={handleProceedToPay}>Proceed to Pay</button>
              </div>
    </div>
  );
})() : <></>}
          </div>
        </div>
      </div>
      <AddressModal />
    </>
  );
};
