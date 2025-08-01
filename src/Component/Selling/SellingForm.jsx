
import React, { useRef, useState } from "react";
import { Form } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { sellingrequest } from "../../Apis/apiHandlers";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Import Toastify CSS
import { useSelector } from "react-redux";

export default function SellingForm() {

  const [showSuccessAlert, setShowsuccessAlert] = useState(false);
  const [showErrorAlert, setShowerrorAlert] = useState(false);

  const fileInputRef = useRef(null);

  const [message, setMessage] = useState();

  const [isDisable, setIsdisable] = useState(false);

  // Get authentication state from Redux
  const { isAuthenticated } = useSelector((state) => state.user);
  const navigate = useNavigate();  // Ensure navigation works
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    productName: "",
    price: "",
    images: [],
    description: "",

  });


  const clearImginput = () =>{
    if (fileInputRef.current) {
      fileInputRef.current.value = null;
    }
  }

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    email: "",
    productName: "",
    price: "",
    images: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === "file") {
      setFormData((prevData) => ({
        ...prevData,
        [name]: files,
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const validateForm = () => {
    let formErrors = {};
    let isValid = true;

    // Name validation
    if (!formData.name) {
      formErrors.name = "Name is required.";
      isValid = false;
      setIsdisable(false);
    }

    // Phone validation
    if (!formData.phone) {
      formErrors.phone = "Phone number is required.";
      isValid = false;
      setIsdisable(false);
    } else if (!/^\d+$/.test(formData.phone)) {
      formErrors.phone = "Phone number must be numeric.";
      isValid = false;
      setIsdisable(false);
    }

    // Email validation
    if (!formData.email) {
      formErrors.email = "Email is required.";
      isValid = false;
      setIsdisable(false);
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      formErrors.email = "Email is invalid.";
      isValid = false;
      setIsdisable(false);
    }

    // Product name validation
    if (!formData.productName) {
      formErrors.productName = "Product name is required.";
      isValid = false;
      setIsdisable(false);
    }

    // Price validation
    if (!formData.price) {
      formErrors.price = "Value is required.";
      isValid = false;
      setIsdisable(false);
    } else if (isNaN(formData.price)) {
      formErrors.price = "Value must be a number.";
      isValid = false;
      setIsdisable(false);
    }

    // Image validation
    if (!formData.images || formData.images.length === 0) {
      formErrors.images = "Please upload at least one image.";
      isValid = false;
      setIsdisable(false);
    }

    // Description validation
    if (!formData.description) {
      formErrors.description = "Description is required.";
      isValid = false;
      setIsdisable(false);
    }

    setErrors(formErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    setIsdisable(true);
    e.preventDefault();

    // Validate form before submitting
    if (!validateForm()) return;

    try {
      // console.log("Submitting Form Data:", formData);

      const payload = new FormData();
      payload.append("name", formData.name);
      payload.append("phone", formData.phone);
      payload.append("email", formData.email);
      payload.append("productName", formData.productName);
      payload.append("price", formData.price);
      payload.append("description", formData.description);

      for (let i = 0; i < formData.images.length; i++) {
        payload.append("docs", formData.images[i]);
      }

      const token = localStorage.getItem("token")
      // Make API Call
      const response = await sellingrequest(payload, token);

      // console.log("🔍 API Response:", response);

      // Check response status (Some APIs return 200 instead of 201)
      if (response?.success == true) {
        // console.log("Form submitted successfully:", response.data);
        setMessage(response.message)
        setIsdisable(false);
        setShowsuccessAlert(true)
        setTimeout(() => {
          setShowsuccessAlert(false);
        }, 10000);
        clearImginput();
        // toast.success(response.message);

        setFormData({
          name: "",
          phone: "",
          email: "",
          productName: "",
          price: "",
          images: [],
          description: "",
        });

        setErrors({
          name: "",
          phone: "",
          email: "",
          productName: "",
          price: "",
          images: "",
          description: "",
        });
      } else {
        // console.error("Unexpected API response:", response);
        // toast.error(response.message);
        setMessage(response.message)
        setShowerrorAlert(true)
        setTimeout(() => {
          setShowerrorAlert(false);
        }, 10000);
        setIsdisable(false);
      }
    } catch (error) {
      setMessage(error.message)
      setShowerrorAlert(true)
      setTimeout(() => {
        setShowerrorAlert(false);
      }, 10000);
      // toast.error(error.message);
      setIsdisable(false);
    }
  };


  return (
    <div className="selling_form">
      <div className="container">
        <div className="row">
          <h4 className="text-center">Your Details: What are you Selling?</h4>
        </div>
        <div className="form_bx">
          <div className="row justify-content-center">
            <Form onSubmit={handleSubmit} className="row justify-content-center">
              <div className={showSuccessAlert ? "alert alert-success customAlertboxshow" : "alert alert-success customAlertboxhide"} role="alert">
                {message}
              </div>
              <div className={showErrorAlert ? "alert alert-danger customAlertboxshow" : "alert alert-danger customAlertboxhide"} role="alert">
                {message}
              </div>
              <div className="col-lg-6 col-xl-6">
                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                  <div className="input-group">
                    <Form.Control
                      type="text"
                      name="name"
                      className={`form-control ${errors.name
                        ? "border border-danger"
                        : formData.name
                          ? "border border-success"
                          : ""
                        }`}
                      value={formData.name}
                      onChange={(e) => {
                        const value = e.target.value;
                        const onlyLetters = value.replace(/[^a-zA-Z\s]/g, "");  // Allow only letters (a-z, A-Z) and spaces
                        handleChange({
                          target: {
                            name: "name",
                            value: onlyLetters
                          }
                        });
                      }}
                      placeholder="Name*"
                    />
                    {/* {errors.name && <small className="text-danger">{errors.name}</small>} */}
                  </div>
                </Form.Group>
              </div>
              <div className="col-lg-6 col-xl-6">
                <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
                  <Form.Control
                    type="text"
                    name="phone"
                    className={`form-control ${errors.phone
                      ? "border border-danger"
                      : formData.phone
                        ? "border border-success"
                        : ""
                      }`}
                    value={formData.phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");  // Remove anything that's not a digit
                      if (value.length <= 15) {
                        handleChange({
                          target: {
                            name: "phone",
                            value: value
                          }
                        });
                      }
                    }}
                    placeholder="Phone Number*"
                  />
                  {/* {errors.phone && <small className="text-danger">{errors.phone}</small>} */}
                </Form.Group>
              </div>

              <div className="col-lg-6 col-xl-6">
                <Form.Group className="mb-3" controlId="exampleForm.ControlInput3">
                  <Form.Control
                    type="email"
                    name="email"
                    className={`form-control ${errors.email
                      ? "border border-danger"
                      : formData.email
                        ? "border border-success"
                        : ""
                      }`}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email*"
                  />
                  {/* {errors.email && <small className="text-danger">{errors.email}</small>} */}
                </Form.Group>
              </div>

              <div className="col-lg-6 col-xl-6">
                <Form.Group className="mb-3" controlId="exampleForm.ControlInput4">
                  <Form.Control
                    type="text"
                    name="productName"
                    className={`form-control ${errors.productName
                      ? "border border-danger"
                      : formData.productName
                        ? "border border-success"
                        : ""
                      }`}
                    value={formData.productName}
                    onChange={handleChange}
                    placeholder="Product Name*"
                  />
                  {/* {errors.productName && (
                    <small className="text-danger">{errors.productName}</small>
                  )} */}
                </Form.Group>
              </div>

              <div className="col-lg-6 col-xl-6">
                <Form.Group className="mb-3" controlId="exampleForm.ControlInput5">
                  <Form.Control
                    type="text"
                    name="price"
                    className={`form-control ${errors.price
                      ? "border border-danger"
                      : formData.price
                        ? "border border-success"
                        : ""
                      }`}
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Value*"
                    onInput={(e) => e.target.value = e.target.value.replace(/\D/g, '')}
                  />
                  {/* {errors.price && <small className="text-danger">{errors.price}</small>} */}
                </Form.Group>
              </div>

              <div className="col-lg-6 col-xl-6">
                <Form.Group controlId="formFile" className="mb-3">
                  <Form.Control
                    ref={fileInputRef}
                    type="file"
                    name="images"
                    className={`form-control ${errors.images
                      ? "border border-danger"
                      : formData.images && formData.images.length > 0
                        ? "border border-success"
                        : ""
                      }`}
                    multiple
                    encType="multipart/form-data"
                    onChange={handleChange}
                  />
                  {/* {errors.images && <small className="text-danger">{errors.images}</small>} */}
                </Form.Group>
              </div>

              <div className="col-lg-12 col-xl-12">
                <Form.Group className="mb-3">
                  <Form.Control
                    as="textarea"
                    rows={3}
                    className={`form-control ${errors.description
                      ? "border border-danger"
                      : formData.description
                        ? "border border-success"
                        : ""
                      }`}
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Description of your product*"
                  />
                  {/* {errors.description && (
                    <small className="text-danger">{errors.description}</small>
                  )} */}
                </Form.Group>
              </div>

              <div className="col-lg-12 col-xl-12">
                <div className="form_bx-btn">
                  <button
                    onClick={handleSubmit}
                    className="btn w-100 text-center"
                    disabled={isDisable}
                  >
                    {isDisable ? "Sending Message..." : "Send Message"}
                  </button>
                </div>
              </div>
            </Form>
          </div>
        </div>
      </div>
      {/* <ToastContainer /> */}
    </div>
  );
}
