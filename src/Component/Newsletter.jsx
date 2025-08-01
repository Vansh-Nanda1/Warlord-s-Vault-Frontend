import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import $ from "jquery";
import "jquery-validation";
import { newsletter } from "../Apis/apiHandlers";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Newsletter() {
  const [loading, setLoading] = useState(false);

  const [showSuccessAlert, setShowsuccessAlert] = useState(false);
  const [showErrorAlert, setShowerrorAlert] = useState(false);
  const [message, setMessage] = useState();


  useEffect(() => {
    // jQuery validation logic
    $("#newsletterForm").validate({
      rules: {
        fname: {
          required: true,
          minlength: 3,
        },
        lname: {
          required: true,
          minlength: 3,
        },
        email: {
          required: true,
          email: true,
        },
      },
      errorClass: "is-invalid",
      validClass: "is-valid",
      errorElement: "div",
      errorPlacement: function (error, element) {
        error.addClass("invalid-feedback d-none");
        error.insertAfter(element);
      },
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if ($("#newsletterForm").valid()) {
      setLoading(true);
      const payload = {
        email: $("input[name='email']").val(),
        firstName: $("input[name='fname']").val(),
        lastName: $("input[name='lname']").val()
      };

      try {
        const response = await newsletter(payload);
        if (response.message == "Subscribed successfully") {
          setMessage("Thank you for Subscribing Our Newsletter!");
          setShowsuccessAlert(true)
          setTimeout(() => {
            setShowsuccessAlert(false);
          }, 10000);
        };
        // console.log("API Response:", response);
        // toast.success("Thank you for subscribing to our newsletter!");
        $("#newsletterForm")[0].reset();
      } catch (error) {
        // console.error("API Error:", error);
        // toast.error("Failed to subscribe. Please try again later.");
        setMessage(error.message);
        setShowerrorAlert(true)
        setTimeout(() => {
          setShowerrorAlert(false);
        }, 10000);
      } finally {
        setLoading(false);
      }
    } else {
      // toast.warn("Please fill out the form correctly.");
      // setMessage("Please fill out the form correctly.");
      // setShowerrorAlert(true)
      // setTimeout(() => {
      //   setShowerrorAlert(false);
      // }, 3000);
    }
  };


  return (
    <>
      {/* <ToastContainer position="top-right" autoClose={3000} /> */}
      <div className="newsletter-wrapper pt-4">
        <div className="container">
          <div className="row align-items-center news_bg gy-3">
            <div className="col-lg-3 col-xl-3">
              <div className="content">
                <h3>Newsletter</h3>
                {/* <p>Get you good opportunity</p> */}
              </div>
            </div>
            <div className="col-lg-9 col-xl-9">
              <form id="newsletterForm">
                <div className={showSuccessAlert ? "alert alert-success customAlertboxshow" : "alert alert-success customAlertboxhide"} role="alert">
                  {message}
                </div>
                <div className={showErrorAlert ? "alert alert-danger customAlertboxshow" : "alert alert-danger customAlertboxhide"} role="alert">
                  {message}
                </div>
                <div className="form_wrap">
                  <div className="row">
                    <div className="col-12 d-flex gap-3 custom_form">
                      <input
                        type="text"
                        name="fname"
                        className="form-control"
                        placeholder="First Name"
                        onInput={(e) => e.target.value = e.target.value.replace(/[0-9]/g, '')}
                      />
                      <input
                        type="text"
                        name="lname"
                        className="form-control"
                        placeholder="Last Name"
                        onInput={(e) => e.target.value = e.target.value.replace(/[0-9]/g, '')}
                      />
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Your Email"
                      />
                    </div>
                    <div className="col-12 mt-3">
                      <Link
                        to="#"
                        className={`btn btn-primary ${loading ? "disabled" : ""}`}
                        onClick={handleSubmit}
                      >
                        {loading ? "Submitting..." : "Sign up to our Newsletter"}
                      </Link>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

