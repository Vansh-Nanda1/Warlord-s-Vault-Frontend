import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import $ from "jquery";
import "jquery-validation";

export const ResetPassword = () => {
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Initialize jQuery validation on form mount
    $("#resetPasswordForm").validate({
      rules: {
        newPassword: {
          required: true,
          minlength: 6, // Minimum password length (adjust as needed)
        },
        confirmPassword: {
          required: true,
          equalTo: "#newPassword", // Ensure "Confirm Password" matches "New Password"
        },
      },
      messages: {
        newPassword: {
          required: "Please enter a new password",
          minlength: "Password must be at least 6 characters long",
        },
        confirmPassword: {
          required: "Please confirm your password",
          equalTo: "Passwords do not match",
        },
      },
      submitHandler: function (form) {
        // If form is valid, handle password reset logic
        setMessage("Password reset successfully!");
        // You can add API calls here for resetting the password.
        form.reset();
      },
    });
  }, []);

  return (
    <>
      <div className="forget-pass-section mt-4">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <h3 className="text-center mb-4">Set Your New Password</h3>
              <form id="resetPasswordForm" onSubmit={(e) => e.preventDefault()}>
                <div className="mb-3">
                  <label htmlFor="newPassword" className="form-label">
                    New Password
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    id="newPassword"
                    name="newPassword"
                    placeholder="Enter new password"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="confirmPassword" className="form-label">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="Confirm new password"
                    required
                  />
                </div>

                <div className="reset-btn mt-4">
                  {/* Use Link to submit the form */}
                  <Link to="#" className="btn btn-primary w-100" onClick={() => $("#resetPasswordForm").submit()}>
                    Reset Password
                  </Link>
                </div>
              </form>

              {/* Display message after form submission */}
              {message && <div className="message mt-3">{message}</div>}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
