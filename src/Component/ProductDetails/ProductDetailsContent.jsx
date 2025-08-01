
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSpecificProduct, customizeproduct } from "../../Apis/apiHandlers"; // Added customizeproduct import
import { useDispatch, useSelector, useStore } from "react-redux";
import { addtoCartAPI } from "../../redux/cartSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Spinner Loader Component
const Spinner = () => (
  <div
    className="d-flex justify-content-center align-items-center"
    style={{ height: "50vh" }}
  >
    <div
      className="spinner-border text-warning border-1"
      role="status"
    >
      <span className="visually-hidden">Loading...</span>
    </div>
  </div>

);

export default function ProductDetailsContent() {
  const dispatch = useDispatch();
  const { id } = useParams();

  const [totalQuantity, setTotalQuantity] = useState(1);
  const [specificProduct, setSpecificProduct] = useState([]);
  const [descheck, setDescheck] = useState(true);
  const [soldStatus, setSoldStatus] = useState(false);
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);
  const { isAuthenticated } = useSelector((state) => state.user);
  const [status, setSatus] = useState("")
  const [message, setMessage] = useState("")
  // console.log(isAuthenticated)

  const navigate = useNavigate()
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await getSpecificProduct(id);
        if (response?.product) {
          setSpecificProduct(
            Array.isArray(response.product)
              ? response.product
              : [response.product]
          );
          // setDescription()
          setSoldStatus(response.product.sold);
          shortDes(response.product.description)
        }
      } catch (error) {
        // console.error("Error fetching product:", error);
        toast.error("Failed to fetch product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);


  // created by kartik
  const [des, setDes] = useState("");

  const shortDes = (text) => {
    const words = text.split(" ");
    if (words.length <= 121) {
      setDescheck(false);
    }
    setDes(words.slice(0, 120).join(" "));
  }


  const handleQuantityChange = (e) => {
    const value = Math.min(parseInt(e.target.value, 10) || 1, 20);
    setTotalQuantity(value);
  };

  const incrementQuantity = () =>
    setTotalQuantity((prev) => Math.min(prev + 1, 20));
  const decrementQuantity = () =>
    setTotalQuantity((prev) => Math.max(prev - 1, 1));

  const handleAddToCart = (product) => {
    if (!isAuthenticated) {
      toast.error("Please login to add items to the cart!"); // Show error message
      navigate("/login"); // Redirect to login
      return;
    }

    if (totalQuantity < 1) {
      toast.error("Please select at least 1 quantity.");
      return;
    }

    const payload = {
      products: [
        {
          productId: product._id,
          quantity: totalQuantity,
        },
      ],
    };

    dispatch(addtoCartAPI(payload));
    setSatus("success")
    setMessage("Product Added To Cart")
    setTimeout(() => {
      setSatus("")
      setMessage("")
    }, 1000);
  };

  if (loading) return <Spinner />;

  if (specificProduct.length === 0) {
    return <div className="text-center py-5">No product found.</div>;
  }


  const handleShow = () => {
    if (show == false) {
      setShow(true);
    }
    else {
      setShow(false);
    }
  }


  return (
    <>
      {specificProduct.map((item, index) => (
        <div key={item._id || index}>
          {/* <div className="top_bar">
            <h3>{item.name}</h3>
            <p className={show ? "hide_full_des" : "show_full_des"}>{des} <button onClick={handleShow} className={descheck ? "show_read_more_btn text-primary" : "hide_read_more_btn text-primary"}>...Read More</button></p>
            <p className={show ? "show_full_des" : "hide_full_des"}>{item.description} <button onClick={handleShow} className="text-primary">...Show Less</button></p>
          </div> */}
          <div className="top_bar">
            <h3>{item.name}</h3>

            {!show ? (
              <p className="show_full_des">
                <span dangerouslySetInnerHTML={{ __html: des }}></span>
                {descheck && (
                  <button onClick={handleShow} className="show_read_more_btn text-primary">...Read More</button>
                )}
              </p>
            ) : (
              <p className="show_full_des">
                <span dangerouslySetInnerHTML={{ __html: item.description }}></span>
                <button onClick={handleShow} className="text-primary">...Show Less</button>
              </p>
            )}
          </div>

          {/* <div className="price">
            <h3>$ 100 <span className="customProductdel"><del>$ {item.price}</del></span></h3>
            <h3>$ {item.price}</h3>
          </div> */}
          {item.discountPrice !== 0 && ('discountPrice' in item) && item.discountPrice !== null ? (
            <div className="price ">
              <h3>$ {item.discountPrice} <span className="customProductdel"><del>$ {item.price}</del></span></h3>
            </div>
          ) : (
            <div className="price">
              <h3>$ {item.price}</h3>
            </div>
          )}

          {/* Dropdown selections */}
          <div className="selecT_bx">
            <div className="row gy-3">
              <div className="col-lg-6"></div>
            </div>
          </div>

          {/* Radio Options for Engraving */}

          {/* Medal Mounting Options */}

          {/* Velvet Pouch Option */}

          {/* Quantity and Add to Cart Section */}
          <div className="row py-4 gy-3 align-items-center">
            {soldStatus ? (
              <div className="col-12">
                <h5 className="text-danger">OUT OF STOCK</h5>
              </div>
            ) : (
              <>
                <div className="col-lg-6">
                  <div className="add-to-cart">

                    <a
                      onClick={() => handleAddToCart(item)}
                      style={{ cursor: "pointer" }}
                    >
                      <i className="fas fa-cart-plus"></i> Add To Cart
                    </a>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="quantity_main_bx">
                    <span>Quantity: </span>
                    <div className="quantity_input">
                      <div className="medal_quantity form-control d-flex align-items-center">
                        <button type="button" onClick={decrementQuantity}>
                          -
                        </button>
                        <input
                          type="number"
                          className="form-control text-center"
                          value={totalQuantity}
                          onChange={handleQuantityChange}
                          readOnly
                        />
                        <button type="button" onClick={incrementQuantity}>
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                {message && (
                  <div
                    className={`alert ${status === "success" ? "alert-success" : "alert-danger"
                      }`}
                    role="alert"
                  >
                    {message}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      ))}


      {/* <ToastContainer position="top-right" autoClose={1000} /> */}
    </>
  );
}
