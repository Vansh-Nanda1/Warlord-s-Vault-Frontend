import React, { useEffect, useState } from "react";
import { ContactCard } from "./ContactCard";
import { ContactMap } from "./ContactMap";
import { Link } from "react-router-dom";
import $ from "jquery";
import "jquery-validation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { contactus } from "../../Apis/apiHandlers";

export default function ContactInfo() {

  const [showSuccessAlert, setShowsuccessAlert] = useState(false);
  const [showErrorAlert, setShowerrorAlert] = useState(false);
  const [message, setMessage] = useState();


  useEffect(() => {
    // jQuery Validation Logic
    $("#contactForm").validate({
      rules: {
        name: {
          required: true,
          minlength: 3,
        },
        email: {
          required: true,
          email: true,
        },
        subject: {
          required: true,
        },
        message: {
          required: true,
          minlength: 10,
        },
      },
      errorClass: "is-invalid",
      validClass: "is-valid",
      errorElement: "div",
      errorPlacement: function (error, element) {
        if (error.text() !== "This field is required.") {
          error.addClass("invalid-feedback");
          error.insertAfter(element);
        }
      },
    });
  }, []);

  const [disable, setDisable] = useState(false);


  const handleSubmit = async (e) => {
    e.preventDefault();
    setDisable(true)

    if ($("#contactForm").valid()) {
      const payload = {
        name: $("#name").val(),
        email: $("#email").val(),
        subject: $("#subject").val(),
        message: $("#message").val(),
      };

      try {
        let response = await contactus(payload); // Call API handler
        // console.log(response.message);
        // toast.success();
        setMessage(response.message);
        setDisable(false)
        setShowsuccessAlert(true)
        setTimeout(() => {
          setShowsuccessAlert(false);
        }, 10000);
        $("#contactForm")[0].reset(); // Reset the form after success
      } catch (error) {
        // console.error("API Error:", error.message);
        // toast.error("Failed to send the message. Please try again later.");
        setMessage(error.message);
        setDisable(false);
        setShowerrorAlert(true)
        setTimeout(() => {
          setShowerrorAlert(false);
        }, 10000);
      }
    } else {
      // toast.warn("Please fill out the form correctly.");
      setDisable(false);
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
      <section className="contact_wrappers">
        <div className="container">
          <ContactCard />
          <div className="row g-5">
            <div className="col-lg-6">
              <ContactMap />
            </div>
            <div className="col-lg-6">
              {/* <h3 className="mb-2"></h3> */}
              <div className="form_input_bx h-100">
                <form id="contactForm">
                  <div className={showSuccessAlert ? "alert alert-success customAlertboxshow" : "alert alert-success customAlertboxhide"} role="alert">
                    {message}
                  </div>
                  <div className={showErrorAlert ? "alert alert-danger customAlertboxshow" : "alert alert-danger customAlertboxhide"} role="alert">
                    {message}
                  </div>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          name="name"
                          id="name"
                          placeholder="Your Name"
                          onInput={(e) => {
                            e.target.value = e.target.value.replace(/[0-9]/g, "");
                          }}
                        />
                        <label htmlFor="name">Your Name</label>
                      </div>
                    </div>
                    <div className="col-md-6">

                      <div className="form-floating">
                        <input
                          type="email"
                          className="form-control"
                          name="email"
                          id="email"
                          placeholder="Your Email"
                        />
                        <label htmlFor="email">Your Email</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          name="subject"
                          id="subject"
                          placeholder="Subject"
                        />
                        <label htmlFor="subject">Subject</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating">
                        <textarea
                          className="form-control"
                          name="message"
                          placeholder="Leave a message here"
                          id="message"
                          style={{ height: "130px" }}
                        ></textarea>
                        <label htmlFor="message">Message</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <button
                        to="#"
                        className="btn w-100 py-3 form_btn"
                        onClick={handleSubmit}
                        disabled={disable}
                      >
                        {disable ? "Sending Message..." : "Send Message"}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

