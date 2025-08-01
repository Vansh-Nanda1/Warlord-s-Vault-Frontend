import React, { useState, useEffect } from "react";
import AddressModal from "../PopupModal/AddressModel";
import { useSelector, useDispatch } from "react-redux";
import { getCart, removeFromCartAPI } from "../../redux/cartSlice";
import { checkoutorder, getaddress, getAllCart, updateCartItem } from "../../Apis/apiHandlers";
import { Link, useNavigate } from "react-router-dom";
import { createOrder } from "../../Apis/apiHandlers";
import { toast } from "react-toastify";

export default function AddToCart() {
  const dispatch = useDispatch();
  const cartitems = useSelector((state) => state.cart.cart);
  // console.log("cartitem : ",cartitems)
  const cartPrice = useSelector((state) => state.cart.cart.totalPrice)
  const [quantities, setQuantities] = useState({});
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [placeOrderID,setPlaceOrderID] = useState()
  const [cartTotal, setCartTotal] = useState(cartitems?.totalPrice || 0);
  

  const navigate = useNavigate()

  const deliveryCharges =
    useSelector((state) => state.cart.deliveryCharges) || 50;


    useEffect(() => {
      setLoading(true);
      dispatch(getCart());
      setLoading(false)
    }, []);

    const fetchAddress = async () => {
      const token = localStorage.getItem("token");  
      if (!token) throw new Error("Token not found");

      const response = await getaddress(token);
      // console.log("Address response:", response.address);
      setAddress(response.address);
      };

  useEffect(() => {
    fetchAddress();
    if (cartitems?.products) {
      const initialQuantities = cartitems?.products?.reduce((acc, product) => {
        acc[product.productId] = product.quantity || 1; 
        return acc;
      }, {});
      setQuantities(initialQuantities);
    }
  }, [cartitems?.products]);
  

  const handleQuantityChange = async (id, newQuantity) => {
    const updatedQuantity = Math.max(1, newQuantity);
    // console.log("updatedQuantity : ", updatedQuantity);
  
    const prevQuantity = quantities[id] || 1; 
    const product = cartitems?.products.find((item) => item.productId === id);
    if (!product) return;
  
    const pricePerUnit = product.price;
    const priceDifference = (updatedQuantity - prevQuantity) * pricePerUnit;
  
    setQuantities((prevQuantities) => ({
      ...prevQuantities,
      [id]: updatedQuantity,
    }));
  
    setCartTotal((prevTotal) => prevTotal + priceDifference);
  
    try {
      const data = {
        quantity: updatedQuantity,
      };
      await updateCartItem(id, data);
      
      setTimeout(() => dispatch(getCart()), 1000);
    } catch (error) {
      console.error("Error updating item quantity:", error);
    }
  };

  const handleremove = async (id) => {
    try {
      let type = null;
  
      // Check if ID exists in products
      if (cartitems.products.some((product) => product.productId === id)) {
        type = "product";
      }
      // Check if ID exists in medals
      else if (cartitems.medals.some((medal) => medal.medalId === id)) {
        type = "medal";
      }
      else if (cartitems.customizedProducts.some((customizeProduct) => customizeProduct.customizeProductId === id)) {
        type = "product";
      }
  
      if (!type) {
        // toast.error("Item not found in cart!");
        return;
      }
  
      const response = await dispatch(removeFromCartAPI({ id, type }));
      // console.log("removeFromCartAPI : ",response)
      dispatch(getCart());
      // toast.success("Item removed")
    } catch (error) {
      // toast.error("Something went wrong!");
    }
  };


  const handlePlaceOrder = async () => {

    if(!address){
      // toast.warn("Please save the address first!")
    }
    setLoading(true); 

    const orderPayload = {
      items: [
        ...cartitems.products.map((product) => ({
          productId: product.productId,
          quantity: quantities[product.productId] || 1,
        })),
        ...cartitems.medals.map((medal) => ({
          medalId: medal.medalId,
          quantity: quantities[medal.medalId] || 1,
        })),
      ],
      totalAmount: cartitems.totalPrice - 5 + (deliveryCharges || 0), 
      deliveryCharges,
    };
    


    try {
      const token = localStorage.getItem("token");  
      if (!token) throw new Error("Token not found");
  
      const response = await createOrder(orderPayload, token); 
      if (response?.order?._id) {
          setPlaceOrderID(response.order._id);
  
          
  
          // Call checkout API with token
          const checkoutOrderResponse = await checkoutorder(response.order._id, token);
          // console.log("checkoutOrderResponse:", checkoutOrderResponse);

          navigate(`/checkout/${response.order._id}`, {
            state: { type: "product", orderId: response.order._id, response: checkoutOrderResponse },
        });
      } else {
          console.error("Failed to create order:", response.data.message);
      }
    } catch (error) {
      console.error("Error placing order:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    {/* {loading && (
      <div className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-white bg-opacity-75">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )} */}
      <div className="addtocart-section mt-5 mb-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-7">
              <div className="card-product-list-box">
                <div className="card-product-list-box-little d-flex justify-content-between">
                  <h5 className="m-0">Order list</h5>
                  <div className="address-btn">
                    <a
                      href="#"
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal"
                    >
                      <i className="fa-solid fa-location-crosshairs"></i>{" "}
                      Address
                    </a>
                  </div>
                </div>
                <div className="card-product-list-scroll-box">
                  {cartitems?.products?.length > 0 ? (
                    cartitems?.products?.map((product) => (
                      <div
                        className="card-product-main d-flex align-items-center"
                        key={product.productId}
                      >
                        <div className="product-img">
                          <img src={product.images?.[0]?.location} alt={product.name} />
                        </div>
                        <div className="name-info">
                          <Link to={`/productdetails/${product.productId}`}>{product.name}</Link>
                          {/* <div className="name-info-amount mt-2">
                            <p className="m-0">Amount: ${product.price}</p>
                            <p className="m-0">Discount Price: ${product.discountPrice}</p>
                            <p className="m-0">Shipping Price: ${product.shippingPrice}</p>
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
                            <div className="update-quantity d-flex align-items-center gap-2">
                              <label htmlFor={`quantity-${product.productId}`}>
                                Qty:
                              </label>
                              <input
                                type="number"
                                id={`quantity-${product.productId}`}
                                value={quantities[product.productId] || 1}
                                min="1"
                                readOnly
                                style={{ width: "30px", cursor: "not-allowed", border:"none" }}
                              />
                            </div>
                            <div className="remove-btn">
                              <a
                                href="#"
                                onClick={(e) => {
                                  e.preventDefault();
                                  // console.log(product.productId)
                                  handleremove(product.productId);
                                }}
                              >
                                Remove
                              </a>
                            </div>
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
                        <div className="remove-btn">
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              // console.log("Removing medal with ID:", medal.medalId);
                              handleremove(medal.medalId);
                            }}
                          >
                            Remove
                          </a>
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
                      <Link to={`/customdetailedpage/${customizedProducts.productId}`}>{customizedProducts.productName}</Link>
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
                            <p>Bar Price : ${customizedProducts.maxBarQuantity * 10}</p>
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
  <p className="m-0">Shipping Price: ${customizedProducts.shippingPrice || 0}</p>
                        </div>
                      </div>
                      <div className="name-info-btn mb-3 mt-2 d-flex gap-5">
                        <div className="update-quantity d-flex align-items-center gap-2">
                          
                        </div>
                        <div className="remove-btn">
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              // console.log("Removing medal with ID:", customizedProducts.customizeProductId);
                              handleremove(customizedProducts.customizeProductId);
                            }}
                          >
                            Remove
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  ))}
                </div>
                <div className="order-btn text-start mt-5 mb-3 me-4">
                    <h3>Shipping Address:</h3>
                    {
                        address ? (
                            <div>
                                <p>Address: {address.address}</p>
                                <p>Country: {address.country}</p>
                                <p>Phone No: {address.phoneNo}</p>
                                <p>PinCode: {address.pinCode}</p>
                                <p>State: {address.state}</p>
                                <p>Suburb: {address.suburb}</p>
                            </div>
                        ) : (
                            <p>No shipping address available.</p>
                        )
                    }
                </div>

                <div className="order-btn text-end mt-4 mb-3 me-4">
                  {
                  (cartitems?.products?.length > 0 || cartitems?.medals?.length || cartitems?.customizedProducts?.length) 
                  && (
                    <Link
                      onClick={!loading ? handlePlaceOrder : null} // Prevent multiple clicks
                      className={`btn btn-primary ${loading ? "disabled" : ""}`}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" />
                          Placing Order...
                        </>
                      ) : (
                        "Place Order"
                      )}
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* {(cartitems?.products?.length > 0 || cartitems?.medals?.length || cartitems?.customizedProducts?.length) ? (
              <div className="col-lg-5 mt-sm-4 mt-md-4 mt-lg-0">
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
                    <div className="addtocart-payment-price mt-3 d-flex justify-content-between">
                      <h6>Shipping Price</h6>
                      <p>
                        $
                        {cartitems.shippingPrice.toFixed(2)}
                      </p>
                    </div>
                    
                    <div className="total-payment d-flex justify-content-between">
                      <h5>Total Amount</h5>
                      <h5>
                        $
                        {cartitems.totalPrice.toFixed(2)}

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
              </div>
            ) : (
              <></>
            )} */}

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
    </div>
  );
})() : <></>}

          </div>
        </div>
      </div>
      <AddressModal />
    </>
  );
}








