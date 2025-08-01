import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSpecificProduct, customizeproduct } from "../../Apis/apiHandlers";
import { useDispatch, useSelector } from "react-redux";
import { addtoCartAPI } from "../../redux/cartSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Select from "react-select";
import { Tooltip } from "react-bootstrap";
import { OverlayTrigger, Button } from "react-bootstrap";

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
  const [specificProduct, setSpecificProduct] = useState(null);
  const [soldStatus, setSoldStatus] = useState(false);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(true);

  const [descheck, setDescheck] = useState(true);

  const [selectedClasps, setSelectedClasps] = useState([]);
  const [selectedBars, setSelectedBars] = useState(null);
  const [mountingOption, setMountingOption] = useState(false);

  const { isAuthenticated } = useSelector((state) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await getSpecificProduct(id);
        // console.log("response : ", response);
        if (response?.product) {
          setSpecificProduct(response.product);
          setSoldStatus(response.product.sold);
          shortDes(response.product.description);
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

  const handleQuantityChange = (e) =>
    setTotalQuantity(Math.min(parseInt(e.target.value, 10) || 1, 20));
  const incrementQuantity = () =>
    setTotalQuantity((prev) => Math.min(prev + 1, 20));
  const decrementQuantity = () =>
    setTotalQuantity((prev) => Math.max(prev - 1, 1));

  // Handle multi-select change for clasps
  const handleClaspsChange = (e) => {
    const selectedOptions = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );
    setSelectedClasps(selectedOptions);
  };


  // created by kartik
  const [des, setDes] = useState("");

  const shortDes = (text) => {
    const words = text.split(" ");
    if (words.length <= 41) {
      setDescheck(false);
    }
    setDes(words.slice(0, 40).join(" "));
    console.log(des);
  }




  const handleAddToCart = async (product) => {
    if (!isAuthenticated) {
      toast.error("Please login to add items to the cart!");
      navigate("/login");
      return;
    }

    if (totalQuantity < 1) {
      toast.error("Please select at least 1 quantity.");
      return;
    }

    let payload = {
      quantity: totalQuantity || 1,
    };

    const token = localStorage.getItem("token");

    if (specificProduct.isCustomized) {
      const hasClasps = specificProduct.clasps.length > 0;
      const hasSelectedClasps = selectedClasps.length > 0;
      const hasBarQuantity = specificProduct.maxBarQuantity > 0 && selectedBars;

      if (!hasSelectedClasps && !hasBarQuantity && !mountingOption) {
        // Regular add to cart (no customization)
        payload = {
          products: [
            {
              productId: product._id,
              quantity: totalQuantity,
            },
          ],
        };
        dispatch(addtoCartAPI(payload));
        toast.success(`${totalQuantity} item(s) added to your cart!`);
        return;
      }

      if (hasClasps && hasSelectedClasps) {
        payload.clasps = selectedClasps.map((clasp) => clasp.value);
      }

      if (hasBarQuantity) {
        payload.maxBarQuantity = parseInt(selectedBars, 10);
      }

      if (mountingOption) {
        payload.mounting = true;
      }

      try {
        const response = await customizeproduct(payload, product._id, token);
        if (response?.success && response.data?._id) {
          payload = {
            products: [
              {
                customizeProductId: response.data._id,
                quantity: 1,
              },
            ],
          };
          dispatch(addtoCartAPI(payload));
          toast.success(`Customized product added to your cart!`);
        } else {
          toast.error("Failed to customize product.");
        }
      } catch (error) {
        toast.error("Error customizing product.");
      }
    } else {
      // If mounting option is selected, hit the customize product API
      if (mountingOption) {
        payload.mounting = true;
        try {
          const response = await customizeproduct(payload, product._id, token);
          if (response?.success && response.data?._id) {
            payload = {
              products: [
                {
                  customizeProductId: response.data._id,
                  quantity: 1,
                },
              ],
            };
            dispatch(addtoCartAPI(payload));
            toast.success(`Mounted medal added to your cart!`);
          } else {
            toast.error("Failed to process mounting option.");
          }
        } catch (error) {
          toast.error("Error processing mounting.");
        }
      } else {
        // Regular add to cart without mounting
        payload = {
          products: [
            {
              productId: product._id,
              quantity: totalQuantity,
            },
          ],
        };
        dispatch(addtoCartAPI(payload));
        toast.success(`${totalQuantity} item(s) added to your cart!`);
      }
    }
  };

  const handleShow = () => {
    if (show == false) {
      setShow(true);
    }
    else {
      setShow(false);
    }
  }


  if (loading) return <Spinner />;
  if (!specificProduct)
    return <div className="text-center py-5">No product found.</div>;

  return (
    <>
      <div>
        <div className="top_bar">
          <h3>{specificProduct.name}</h3>
          <p className={show ? "hide_full_des" : "show_full_des"}>{des} <button className={descheck ? "show_read_more_btn text-primary" : "hide_read_more_btn text-primary"} onClick={handleShow} >...Read More</button></p>
          <p className={show ? "show_full_des" : "hide_full_des"}>{specificProduct.description} <button onClick={handleShow} className="text-primary">...Show Less</button></p>
        </div>
        <div className="price">
          <h3>$ {specificProduct.price}</h3>
        </div>

        {specificProduct.isCustomized && specificProduct.clasps.length > 0 && (
          <div className="selecT_bx">
            <div className="row gy-3">
              <div className="col-lg-6 d-flex align-items-center">
                <Select
                  isMulti
                  options={specificProduct.clasps.map((clasp) => ({
                    value: clasp,
                    label: clasp,
                  }))}
                  onChange={setSelectedClasps}
                  placeholder="Select Service Clasps"
                />

                <OverlayTrigger
                  placement="top"
                  overlay={<Tooltip id="tooltip-top">$10 per clasp</Tooltip>}
                >
                  <Button variant="" className="ms-2">
                    ℹ️
                  </Button>
                </OverlayTrigger>
              </div>
            </div>
          </div>
        )}

        {/* Dropdown for Bar Quantity */}
        {specificProduct.isCustomized &&
          specificProduct.clasps.length === 0 &&
          specificProduct.maxBarQuantity > 0 && (
            <div className="selecT_bx">
              <div className="row gy-3">
                <div className="col-lg-6  d-flex align-items-center">
                  <select
                    className="form-select"
                    onChange={(e) => setSelectedBars(e.target.value)}
                  >
                    <option disabled selected>
                      Select Bar Quantity
                    </option>
                    {[...Array(specificProduct.maxBarQuantity)].map(
                      (_, index) => (
                        <option key={index} value={index + 1}>
                          {index + 1}
                        </option>
                      )
                    )}
                  </select>

                  <OverlayTrigger
                    placement="top"
                    overlay={<Tooltip id="tooltip-top">$10 per Bar</Tooltip>}
                  >
                    <Button variant="" className="ms-2">
                      ℹ️
                    </Button>
                  </OverlayTrigger>
                </div>
              </div>
            </div>
          )}

        <div className="checK_bx mt-3">
          <h5>Medal Mounting Options</h5>
          <p>Do you need this medal mounted ready to wear?</p>
          <div className="row gy-3">
            <div className="col-lg-6">
              <input
                type="radio"
                className="btn-check"
                name="mounting"
                id="looseRibbon"
                defaultChecked
                onChange={() => setMountingOption(false)}
              />
              <label className="btn btn-secondary" htmlFor="looseRibbon">
                No, supply on a loose ribbon
              </label>
            </div>
            <div className="col-lg-6">
              <input
                type="radio"
                className="btn-check"
                name="mounting"
                id="mounted"
                onChange={() => setMountingOption(true)}
              />
              <OverlayTrigger
                placement="top"
                overlay={
                  <Tooltip id="tooltip-mounted">$35 for mounting</Tooltip>
                }
              >
                <label className="btn btn-secondary" htmlFor="mounted">
                  Yes, mount this medal
                </label>
              </OverlayTrigger>
            </div>
          </div>
        </div>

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
                    onClick={() => handleAddToCart(specificProduct)}
                    style={{ cursor: "pointer" }}
                  >
                    <i className="fas fa-cart-plus"></i> Add To Cart
                  </a>
                </div>
              </div>
              {!(
                specificProduct.isCustomized &&
                (specificProduct.clasps.length > 0 ||
                  specificProduct.maxBarQuantity > 0)
              ) && (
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
                )}
            </>
          )}
        </div>
      </div>
      {/* <ToastContainer position="top-right" autoClose={1000} /> */}
    </>
  );
}
