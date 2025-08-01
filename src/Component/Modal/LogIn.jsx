
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { ForgotPassword } from "./ForgotPassword";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, registerUser } from "../../redux/userSlice";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";
import { verifyOtpSignup } from "../../Apis/apiHandlers";



const App = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullname] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [registerOtp, setRegisterOtp] = useState(false)
  const [verificationCode, setVerificationCode] = useState(new Array(6).fill(""));
  const [isDisable, setIsdisable] = useState(false);



  // for alert messages 
  const [showSuccessAlert, setShowsuccessAlert] = useState(false);
  const [showErrorAlert, setShowerrorAlert] = useState(false);
  const [showWarningAlert, setShowwarningAlert] = useState(false);
  const [message, setMessage] = useState();


  const dispatch = useDispatch();
  const { isAuthenticated, isLoading, error } = useSelector(state => state.user);
  // console.log("isAuthenticate------",isAuthenticated)
  const navigate = useNavigate();

  const handleToggle = () => {
    setIsRegistering((prevState) => !prevState);
  };

  // Toggle Password Visibility
  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };


  const handleRegister = async (e) => {
    e.preventDefault();

    const userData = {
      fullName,
      email: email.slice(0, 50),
      password: password.slice(0, 20),
    };

    try {
      const response = await dispatch(registerUser(userData)).unwrap();
      // console.log("response------",response)
      // toast.success("OTP Successfully sended");
      setMessage("OTP Successfully sended");
      setShowsuccessAlert(true)
      setTimeout(() => {
        setShowsuccessAlert(false);
      }, 10000);
      setRegisterOtp(true)



    } catch (error) {
      if (error === "User already exists but Not Verified") {
        // toast.info("User already registered but not verified. Please verify your OTP.");
        setMessage("User already registered but not verified. Please verify your OTP.");
        setShowwarningAlert(true)
        setTimeout(() => {
          setShowwarningAlert(false);
        }, 3000);
        await handleResendOtp();
        setRegisterOtp(true);
      } else {
        // toast.error("Registration failed: " + (error || "Something went wrong!"));
        setMessage("Registration failed: " + (error || "Something went wrong!"));
        setShowwarningAlert(true)
        setTimeout(() => {
          setShowwarningAlert(false);
        }, 10000);
      }
    }
  };


  const handleResendOtp = async () => {
    if (!email || !fullName) {
      toast.error("Missing email or full name!");
      return;
    }

    const userData = {
      resendCode: true,
      fullName,
      email
      // password: password.slice(0, 20), 
    };
    // console.log("userData : ",userData)
    try {
      const response = await dispatch(registerUser(userData)).unwrap();
      // toast.success("OTP Resent Successfully!");  -- not showing the response from apis becouse there is differernt response for different client.
      setMessage("OTP Resent Successfully!")
      setShowsuccessAlert(true)
      setTimeout(() => {
        setShowsuccessAlert(false);
      }, 10000);

      setRegisterOtp(true);
    } catch (error) {
      // toast.error("Failed to resend OTP: " + error.message);
      setMessage("Failed to resend OTP: " + error)
      setShowerrorAlert(true)
      setTimeout(() => {
        setShowerrorAlert(false);
      }, 10000);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    const loginData = {
      email: email.slice(0, 50),
      password: password.slice(0, 20),
    };
    // console.log(loginData)

    try {
      const response = await dispatch(loginUser(loginData)).unwrap();
      if (response.message === "Logged In Sucessfully") {
        setMessage("Logged In Sucessfully")
        setShowsuccessAlert(true)
        setTimeout(() => {
          setShowsuccessAlert(false);
        }, 10000);
        // console.log("login-response : ",response)
        // setTimeout(()=>{
        navigate("/");
        // },1500)
      }
      // console.log("login-response : ",response)
      // Redirect to homepage after login
    } catch (error) {
      console.log(error);
      setMessage(error);
      setShowerrorAlert(true)
      setTimeout(() => {
        setShowerrorAlert(false);
      }, 10000);
      // toast.error("Login failed");
    }
  };



  // Show the ForgotPassword modal
  const handleShow = () => setShowModal(true);

  // Hide the ForgotPassword modal
  const handleClose = () => setShowModal(false);

  const handleChangeOtp = (element, index) => {
    const value = element.value;

    if (value.length === 1 && !isNaN(value)) {
      const newCode = [...verificationCode];
      newCode[index] = value;
      setVerificationCode(newCode);

      // Move to the next input box if not the last
      if (element.nextSibling) {
        element.nextSibling.focus();
      }
    } else if (value === "") {
      const newCode = [...verificationCode];
      newCode[index] = value;
      setVerificationCode(newCode);
    }
  };


  const handleKeyDownOtp = (e, index) => {
    if (e.key === "Backspace") {
      const newCode = [...verificationCode];
      newCode[index] = "";
      setVerificationCode(newCode);

      if (e.target.previousSibling) {
        e.target.previousSibling.focus();
      }
    }
  };

  const handleSubmitOtp = async () => {
    setIsdisable(true)
    const enteredCode = verificationCode.join("");

    const userData = {
      fullName,
      email: email.slice(0, 50),
      password: password.slice(0, 20),
      verificationCode: enteredCode,
    };

    try {
      const response = await dispatch(registerUser(userData)).unwrap();

      // ✅ Show the success toast message
      // toast.success("OTP Verified Successfully! Now you can login");
      setMessage("OTP Verified Successfully! Now you can login")
      setShowsuccessAlert(true)
      setTimeout(() => {
        setShowsuccessAlert(false);
      }, 10000);
      setIsdisable(false)

      // Optional console log for debugging
      // console.log("response------", response);
      setEmail("");
      setPassword("");
      setFullname("");
      setVerificationCode(new Array(6).fill(""));

      setTimeout(() => {
        setRegisterOtp(false);  // Switch back to login form
        setIsRegistering(false); // Ensure the login form is shown
      }, 1500);

    } catch (error) {
      // toast.error("OTP Verification failed: " + (error.message || "Please try again"));
      setMessage("OTP Verification failed: " + (error || "Please try again"))
      setShowerrorAlert(true)
      setTimeout(() => {
        setShowerrorAlert(false);
      }, 10000);
      setIsdisable(false)
    }
  };

  return (
    <div className="login_page_wrapper">
      {/* <ToastContainer /> */}
      <div className={`container p-0 ${isRegistering ? "active" : ""}`}>
        {/* Login Form */}
        <div className="form-box login">
          <form id="loginForm" onSubmit={handleLoginSubmit}>
            <div className={showSuccessAlert ? "alert alert-success customAlertboxshow" : "alert alert-success customAlertboxhide"} role="alert">
              {message}
            </div>
            <div className={showErrorAlert ? "alert alert-danger customAlertboxshow" : "alert alert-danger customAlertboxhide"} role="alert">
              {message}
            </div>
            <div className={showWarningAlert ? "alert alert-warning customAlertboxshow" : "alert alert-warning customAlertboxhide"} role="alert">
              {message}
            </div>
            <h1>Login</h1>
            <div className="input-box">
              <input
                type="text"
                name="loginUsername"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <i className="bx bxs-user"></i>
            </div>
            <div className="input-box password-field">
              <input
                type={passwordVisible ? "text" : "password"}
                name="loginPassword"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <i className="bx bxs-lock-alt"></i>
              <span
                className="eye-icon"
                onClick={togglePasswordVisibility}
              >
                {passwordVisible ? <FiEyeOff /> : <FiEye />}
              </span>
            </div>
            <div className="forgot-link">
              <Link to="#" onClick={handleShow}>Forgot Password?</Link>
            </div>
            <button
              type="submit"
              className="btn"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>
            <p>
              Don't have an account?{" "}
              <Link to="#" onClick={handleToggle}>
                Register
              </Link>
            </p>
          </form>
        </div>

        {/* Registration Form */}
        <div className="form-box register">
          {
            registerOtp ? (
              <div>
                <div className={showSuccessAlert ? "alert alert-success customAlertboxshow" : "alert alert-success customAlertboxhide"} role="alert">
                  {message}
                </div>
                <div className={showErrorAlert ? "alert alert-danger customAlertboxshow" : "alert alert-danger customAlertboxhide"} role="alert">
                  {message}
                </div>
                <div className={showWarningAlert ? "alert alert-warning customAlertboxshow" : "alert alert-warning customAlertboxhide"} role="alert">
                  {message}
                </div>
                <p className="text-center text-success">Please enter the 6-digit verification code sent to your email.</p>
                <div className="mb-4" style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
                  {verificationCode.map((_, index) => (
                    <input
                      key={index}
                      type="text"
                      maxLength="1"
                      value={verificationCode[index]}
                      onChange={(e) => handleChangeOtp(e.target, index)}
                      onKeyDown={(e) => handleKeyDownOtp(e, index)}
                      onFocus={(e) => e.target.select()}
                      style={{
                        width: "40px",
                        height: "40px",
                        textAlign: "center",
                        fontSize: "18px",
                        border: "1px solid #ccc",
                        borderRadius: "4px",
                      }}
                    />
                  ))}
                </div>
                <Button disabled={isDisable} variant="primary verifyOTP-btn mb-3" onClick={handleSubmitOtp}>
                  {isDisable ? "Verifying..." : "Verify Code"}
                </Button>
                <Link onClick={handleResendOtp} style={{ cursor: "pointer", marginLeft: "10px" }}>
                  Resend OTP?
                </Link>
              </div>
            ) : (
              <form id="registerForm" onSubmit={handleRegister}>
                <div className={showSuccessAlert ? "alert alert-success customAlertboxshow" : "alert alert-success customAlertboxhide"} role="alert">
                  {message}
                </div>
                <div className={showErrorAlert ? "alert alert-danger customAlertboxshow" : "alert alert-danger customAlertboxhide"} role="alert">
                  {message}
                </div>
                <div className={showWarningAlert ? "alert alert-warning customAlertboxshow" : "alert alert-warning customAlertboxhide"} role="alert">
                  {message}
                </div>
                <h1>Registration</h1>
                <div className="input-box">
                  <input
                    type="text"
                    name="registerUsername"
                    placeholder="Fullname"
                    value={fullName}
                    onChange={(e) => {
                      const onlyLetters = e.target.value.replace(/[0-9]/g, ""); // Remove digits
                      setFullname(onlyLetters);
                    }}
                    required
                  />
                  <i className="bx bxs-user"></i>
                </div>
                <div className="input-box">
                  <input
                    type="email"
                    name="registerEmail"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <i className="bx bxs-envelope"></i>
                </div>
                <div className="input-box password-field">
                  <input
                    type={passwordVisible ? "text" : "password"}  // Toggle password type for registration
                    name="registerPassword"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <i className="bx bxs-lock-alt"></i>
                  <span
                    className="eye-icon"
                    onClick={togglePasswordVisibility}  // Toggle the password visibility
                  >
                    {passwordVisible ? <FiEyeOff /> : <FiEye />}
                  </span>
                </div>
                <button
                  type="submit"
                  className="btn"
                  disabled={isLoading}
                >
                  {isLoading ? "Registering..." : "Register"}
                </button>
                <p>
                  Already have an account?{" "}
                  <Link to="#" onClick={handleToggle}>
                    Login
                  </Link>
                </p>
              </form>
            )
          }
          {/* {showModal && <OtpVerificationSignup/>} */}
        </div>

        {/* Toggle Box */}
        <div className="toggle-box">
          <div className="toggle-panel toggle-left">
            <h1>Hello, Welcome!</h1>
            <p>Don't have an account?</p>
            <Link to="#" className="btn register-btn" onClick={handleToggle}>
              Register
            </Link>
            {/* {localStorage.getItem("selling") ? (
              <p>For selling you can call it: </p>
            ) : null} */}
          </div>
          <div className="toggle-panel toggle-right">
            <h1>Welcome Back!</h1>
            <p>Already have an account?</p>
            <Link to="#" className="btn login-btn" onClick={handleToggle}>
              Login
            </Link>
          </div>
        </div>
      </div>
      <ForgotPassword show={showModal} onClose={handleClose} />

      {/* <ToastContainer style={{ marginTop: "75px" }} /> */}
    </div>
  );
};

export default App;