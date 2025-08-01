
import React, { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginResetPassword } from '../../redux/passwordSlice';  // Import the thunk


const ChangePassword = () => {
  const [showSuccessAlert, setShowsuccessAlert] = useState(false);
  const [showErrorAlert, setShowerrorAlert] = useState(false);

  const [message, setMessage] = useState("");
  const [response, setResponse] = useState();

  const [showPassword, setShowPassword] = useState({
    oldPassword: false,
    password: false,
    confirmPassword: false,
  });

  const [disable, setDisable] = useState(false);

  const [isForgetPassword, setIsForgetPassword] = useState(false);
  const [formData, setFormData] = useState({
    oldPassword: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  // const navigate = useNavigate()

  const togglePasswordVisibility = (field) => {
    setShowPassword((prevState) => ({
      ...prevState,
      [field]: !prevState[field],
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    setDisable(true)

    e.preventDefault();
    const newErrors = {};

    if (!isForgetPassword && !formData.oldPassword) {
      newErrors.oldPassword = "Old password is required";
      setDisable(false);
    }
    if (!formData.password) {
      newErrors.password = "New password is required";
      setDisable(false);
    }
    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      setDisable(false);
    }
    if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords must match";
      setDisable(false);
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }


    // old logic
    //   try {
    //     const token = localStorage.getItem('token');
    //     const res = await dispatch(loginResetPassword({ payload: formData, token })).unwrap();
    //     console.log("running")
    //     console.log(res)
    //     // console.log(response);
    //     setResponse(res);
    //     setShowsuccessAlert(true);
    //     setTimeout(() => {
    //       setShowsuccessAlert(false);
    //     }, 3000);
    //     setDisable(false);

    //     setErrors({});
    //     setFormData({
    //       oldPassword: "",
    //       password: "",
    //       confirmPassword: "",
    //     });

    //     // navigate("/profile") if needed
    //   } catch (error) {
    //     console.log("running from error")
    //     console.log(response);
    //     // console.log(error);
    //     setMessage(error);
    //     setShowerrorAlert(true)
    //     setTimeout(() => {
    //       setShowerrorAlert(false);
    //     }, 3000);
    //     setDisable(false);
    //   }
    // };
    try {
      const token = localStorage.getItem('token');
      const res = await dispatch(loginResetPassword({ payload: formData, token })).unwrap();
      if (res.message == "Password has successfully Updated") {
        setMessage(res.message)
        setShowsuccessAlert(true);
        setTimeout(() => {
          setShowsuccessAlert(false);
        }, 12000);
        setDisable(false);
        console.log("running from success")
      } else {
        setDisable(false);
        setMessage(res.message)
        setShowerrorAlert(true)
        setTimeout(() => {
          setShowerrorAlert(false);
        }, 12000);
      }
      // console.log(response);

      setErrors({});
      setFormData({
        oldPassword: "",
        password: "",
        confirmPassword: "",
      });

      // navigate("/profile") if needed
    } catch (error) {
      setDisable(false);
      setMessage("Failed to Update", error.message)
      setShowerrorAlert(true)
      setTimeout(() => {
        setShowerrorAlert(false);
      }, 12000);
    }
  };


  const handleForgetPassword = () => {
    setIsForgetPassword(true);
    setFormData({ oldPassword: "", password: "", confirmPassword: "" }); // Reset form
  };

  return (
    <div className="modal fade" id="changePasswordModal" tabIndex="-1" aria-labelledby="changePasswordModalLabel" aria-hidden="true">
      <div className="forget-pass-inlogin-model modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="changePasswordModalLabel">
              {isForgetPassword ? "Reset Password" : "Change Password"}
            </h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className={showSuccessAlert ? "alert alert-success customAlertboxshow" : "alert alert-success customAlertboxhide"} role="alert">
                Thank you. Your password has been changed.
              </div>
              <div className={showErrorAlert ? "alert alert-danger customAlertboxshow" : "alert alert-danger customAlertboxhide"} role="alert">
                {message}
              </div>
              <div className="mb-3 position-relative">
                <label className="form-label">Old Password</label>
                <div className="input-group">
                  <input
                    type={showPassword.oldPassword ? "text" : "password"}
                    name="oldPassword"
                    value={formData.oldPassword}
                    onChange={handleChange}
                    className={`form-control ${errors.oldPassword ? "is-invalid" : ""}`}
                    placeholder="Enter Old Password"
                  />
                  <span className="input-group-text" onClick={() => togglePasswordVisibility("oldPassword")} style={{ cursor: "pointer" }}>
                    <i className={`fa ${showPassword.oldPassword ? "fa-eye" : "fa-eye-slash"}`}></i>
                  </span>
                </div>
                {errors.oldPassword && <div className="invalid-feedback">{errors.oldPassword}</div>}
              </div>
              {/* )} */}

              {/* New Password */}
              <div className="mb-3 position-relative">
                <label className="form-label">New Password</label>
                <div className="input-group">
                  <input
                    type={showPassword.password ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`form-control ${errors.password ? "is-invalid" : ""}`}
                    placeholder="Enter New Password"
                  />
                  <span className="input-group-text" onClick={() => togglePasswordVisibility("password")} style={{ cursor: "pointer" }}>
                    <i className={`fa ${showPassword.password ? "fa-eye" : "fa-eye-slash"}`}></i>
                  </span>
                </div>
                {errors.password && <div className="invalid-feedback">{errors.password}</div>}
              </div>

              {/* Confirm Password */}
              <div className="mb-3 position-relative">
                <label className="form-label">Confirm Password</label>
                <div className="input-group">
                  <input
                    type={showPassword.confirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`form-control ${errors.confirmPassword ? "is-invalid" : ""}`}
                    placeholder="Confirm New Password"
                  />
                  <span className="input-group-text" onClick={() => togglePasswordVisibility("confirmPassword")} style={{ cursor: "pointer" }}>
                    <i className={`fa ${showPassword.confirmPassword ? "fa-eye" : "fa-eye-slash"}`}></i>
                  </span>
                </div>
                {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
              </div>

              <div className="modal-footer">
                {/* <button type="button" className="btn btn-secondary" onClick={handleForgetPassword}>
                  Forget Password
                </button> */}
                <button type="submit" className="btn btn-primary" disabled={disable}>
                  {isForgetPassword ? "Reset Password" : "Change Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;


