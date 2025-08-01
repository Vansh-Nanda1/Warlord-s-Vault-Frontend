import React, { useState } from "react";
// import { updateProfile } from "../../Apis/apiHandlers";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; 
import { useNavigate } from "react-router-dom";
import { updateProfile } from '../../redux/ProfileSlice'
import { useDispatch, useSelector } from "react-redux";



export const UpdateProfile = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: "",
    // email: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Name is required";
    } 
    else if (formData.fullName.length < 3) {
      newErrors.fullName = "Name must be at least 3 characters";
    }

    // if (!formData.email.trim()) {
    //   newErrors.email = "Email is required";
    // } 
    // else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    //   newErrors.email = "Enter a valid email";
    // }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "", 
    }));
  };
  const dispatch = useDispatch();
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validate()) {
        setLoading(true);

        try {
            const token = localStorage.getItem('token');  // Get token here
            await dispatch(updateProfile({ payload: formData, token })).unwrap();

            setLoading(false);
            // toast.success("Profile updated successfully!");

            setFormData({
                fullName: "",
                // email: "",
            });

            navigate("/profile");
            setTimeout(() => {
                window.location.reload();
            }, 100);

        } catch (error) {
            setLoading(false);
            toast.error(error || "An error occurred while updating your profile. Please try again.");
        }
    }
};
  return (
    <div className="profile-updated-section">
      <div
        className="modal fade"
        id="updateProfileModal"
        tabIndex="-1"
        aria-labelledby="updateProfileModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="updateProfileModalLabel">
                Update Profile
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body" style={{ overflow: "auto" }}>
              <form onSubmit={handleSubmit}>
                {/* Name Input */}
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`form-control ${errors.fullName ? "is-invalid" : ""}`}
                    placeholder="Enter your name"
                    onInput={(e) => e.target.value = e.target.value.replace(/[0-9]/g, '')}
                  />
                  {errors.fullName && <div className="text-danger">{errors.fullName}</div>}
                </div>

                <div className="modal-footer">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading} 
                  >
                    {loading ? "Updating..." : "Update Profile"}
                  </button>
                  <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Container */}
      {/* <ToastContainer /> */}
    </div>
  );
};

