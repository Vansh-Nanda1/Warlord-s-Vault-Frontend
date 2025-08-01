import React, { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import $ from "jquery";
import "jquery-validation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { forgotPassword, otpverify, resetpassword } from "../../Apis/apiHandlers";

export const ForgotPassword = ({ show, onClose }) => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [isSuccess, setIsSuccess] = useState(false);
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [userInfo, setuserInfo] = useState()
  const [disable2, setDisable2] = useState(false);

  const [showSuccessAlert, setShowsuccessAlert] = useState(false);
  const [showErrorAlert, setShowerrorAlert] = useState(false);
  const [showWarningAlert, setShowwarningAlert] = useState(false);
  const [message, setMessage] = useState();

  // Initialize jQuery validation when component mounts
  useEffect(() => {
    $("#forgotPasswordForm").validate({
      rules: {
        email: {
          required: true,
          email: true,
        },
      },
      messages: {
        email: {
          required: "Please enter your email address",
          email: "Please enter a valid email address",
        },
      },
    });
  }, []);

  const handleOtpChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if ($("#forgotPasswordForm").valid()) {
      setIsLoading(true);

      try {
        const response = await forgotPassword(email);
        // console.log("handleSubmit response (forgotPassword) --- ",response)
        setIsSuccess(true);
        setMessage("OTP has been Sent to Your Email Address!");
        setShowsuccessAlert(true)
        setTimeout(() => {
          setShowsuccessAlert(false);
        }, 7000);
      } catch (error) {
        setMessage(error.message || "Something went wrong. Please try again.");
        setShowerrorAlert(true)
        setTimeout(() => {
          setShowerrorAlert(false);
        }, 7000);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleOtpSubmit = async () => {
    setDisable2(true);
    const enteredOtp = otp.join("");

    if (enteredOtp.length === 6) {
      setIsLoading(true);

      try {
        const response = await otpverify({ resetPasswordToken: enteredOtp });
        // console.log("handleOtpSubmit response (otpverify) ----- ",response)
        if (response.message === "OTP verified successfully. You can now proceed to reset your password.") {
          // setuserInfo(response.user.email)
          setDisable2(false)
          setMessage("OTP Verified Successfully!");
          setShowsuccessAlert(true)
          setTimeout(() => {
            setShowsuccessAlert(false);
          }, 7000);
          setIsOtpVerified(true);
        } else {
          setMessage("Invalid OTP. Please try again.");
          setShowerrorAlert(true)
          setTimeout(() => {
            setShowerrorAlert(false);
          }, 7000);
          setDisable2(false)
        }
      } catch (error) {
        setMessage(error.message || "An error occurred while verifying OTP.");
        setShowerrorAlert(true)
        setTimeout(() => {
          setShowerrorAlert(false);
        }, 7000);
        setDisable2(false)
      } finally {
        setIsLoading(false);
        setDisable2(false)
      }
    } else {
      setMessage("Please enter a valid 6-digit OTP.");
      setShowerrorAlert(true)
      setTimeout(() => {
        setShowerrorAlert(false);
      }, 7000);
      setDisable2(false)
    }
  };


  const handlePasswordReset = async () => {
    if (newPassword === confirmPassword && newPassword.length > 5) {
      setIsLoading(true);
      setMessage("");

      // console.log(newPassword , confirmPassword , email , otp.join(''))

      try {
        const payload = {
          password: newPassword,
          confirmPassword: confirmPassword,
          email: email,
          resetPasswordToken: otp.join('')
        };
        // console.log(payload)

        const response = await resetpassword(payload);
        // console.log("handlePasswordReset response (resetpassword) ----- ",response)
        // toast.success("Password Changed Successfully!");
        setMessage("Password Reset Successfully!");
        setShowsuccessAlert(true)
        setTimeout(() => {
          setShowsuccessAlert(false);
        }, 7000);
        setTimeout(()=>{
          onClose();
        },3000)
        setNewPassword("");
        setConfirmPassword("");
      } catch (error) {
        setMessage(error.message || "An error occurred. Please try again.");
        setShowerrorAlert(true)
        setTimeout(() => {
          setShowerrorAlert(false);
        }, 7000);
        setNewPassword("");
        setConfirmPassword("");
      } finally {
        setIsLoading(false);
      }
    } else {
      setMessage("Passwords do not match or are too short.");
      setShowerrorAlert(true)
      setTimeout(() => {
        setShowerrorAlert(false);
      }, 7000);
    }
  };


  return (
    <>
      <Modal show={show} onHide={onClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Forgot Password</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* {message && <div className="alert alert-danger text-center">{message}</div>} */}
          <div className={showSuccessAlert ? "alert alert-success customAlertboxshow" : "alert alert-success customAlertboxhide"} role="alert">
            {message}
          </div>
          <div className={showErrorAlert ? "alert alert-danger customAlertboxshow" : "alert alert-danger customAlertboxhide"} role="alert">
            {message}
          </div>
          <div className={showWarningAlert ? "alert alert-warning customAlertboxshow" : "alert alert-warning customAlertboxhide"} role="alert">
            {message}
          </div>

          {!isSuccess && (
            <form id="forgotPasswordForm" className="forgot-password-section">
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Enter Registered Email Address.
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  name="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="forget-pass-btn">
                <Link
                  to="#"
                  className={`btn w-100 ${isLoading ? "disabled" : ""}`}
                  onClick={handleSubmit}
                  aria-disabled={isLoading}
                >
                  {isLoading ? "Sending..." : "Reset Password"}
                </Link>
              </div>
            </form>
          )}

          {isSuccess && !isOtpVerified && (
            <div className="otp-section text-center">
              <h5>Enter the 6-digit OTP sent to your email</h5>
              <div className="d-flex justify-content-center gap-2 mt-3">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    className="form-control text-center"
                    style={{
                      width: "40px",
                      height: "50px",
                      fontSize: "20px",
                      textAlign: "center",
                    }}
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleOtpChange(e.target.value, index)}
                  />
                ))}
              </div>
              <div className="mt-4">
                <button
                  to="#"
                  className="verify-otp-btn btn btn-primary w-100"
                  onClick={handleOtpSubmit}
                  disabled={disable2}
                >
                  {disable2 ? "Verifying..." : "Verify OTP"}
                </button>
              </div>
            </div>
          )}

          {isOtpVerified && (
            <div className="new-password-section">
              <h5>Set New Password</h5>
              {[
                { label: "New Password", value: newPassword, setValue: setNewPassword, show: showPassword, toggle: setShowPassword },
                { label: "Confirm Password", value: confirmPassword, setValue: setConfirmPassword, show: showConfirmPassword, toggle: setShowConfirmPassword },
              ].map((field, index) => (
                <div key={index} className="mb-3" style={{ position: "relative" }}>
                  <label className="form-label">{field.label}</label>
                  <input
                    type={field.show ? "text" : "password"}
                    className="form-control"
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                    value={field.value}
                    onChange={(e) => field.setValue(e.target.value)}
                  />
                  <div
                    style={{
                      position: "absolute",
                      right: "10px",
                      top: "68%",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                    }}
                    onClick={() => field.toggle(!field.show)}
                  >
                    {field.show ? <FiEyeOff /> : <FiEye />}
                  </div>
                </div>
              ))}
              <div className="reset-pass-btn">
                <Link
                  to="#"
                  className="reset-pass-btn btn btn-success w-100"
                  onClick={handlePasswordReset}
                >
                  Reset Password
                </Link>
              </div>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
};
