
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProfile } from "../../redux/ProfileSlice";
import ChangePassword from "../Modal/ChangePassword";
import { UpdateProfile } from "../Modal/UpdateProfile";
import axios from "axios";

// added for logout functionality
import { toast, ToastContainer } from "react-toastify";
import {
  allcategories,
  categoriesslilider,
  getAllCart,
  logout,
} from "../../Apis/apiHandlers";
import Cookies from "js-cookie";

const UserProfile = () => {
  const dispatch = useDispatch();
  const { user, isLoading, error } = useSelector((state) => state.profile);
  // console.log("user : ",user)
  const [loadingDelay, setLoadingDelay] = useState(true);
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [getImage, setImage] = useState(null)
  const [customAlert, setCustomalert] = useState(false);

  useEffect(() => {
    dispatch(getProfile());

    const timer = setTimeout(() => {
      setLoadingDelay(false);
    }, 10);

    return () => clearTimeout(timer);
  }, [dispatch]);


  const getProfileImage = async () => {
    const token = localStorage.getItem("token")
    const getProfilePicture = await axios.get("https://jbmilitaryantiques.com.au/api/v1/user/upload", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    // console.log("getProfilePicture : ",getProfilePicture.data.url)
    setImage(getProfilePicture.data.url)
  }

  useEffect(() => {
    getProfileImage()
  }, [])

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };


  const autoSave = () => {
    setTimeout(() => {
      setCustomalert(false);
    }, 2000)
  }

  const uploadProfilePicture = async () => {
    if (!imageFile) {
      // alert("Please select an image first.");
      setCustomalert(true);
      autoSave();
      return;
    }



    const formData = new FormData();
    formData.append("doc", imageFile);

    try {
      setUploading(true);
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "https://jbmilitaryantiques.com.au/api/v1/user/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            imageType: "profilePicture",
          },
        }
      );
      window.location.reload()
      // console.log("image response : ",response.data.data.image.location)

      if (response.status === 200) {
        // alert("Profile picture uploaded successfully!");
        dispatch(getProfile());
      }
    } catch (error) {
      // console.error("Failed to upload profile picture", error);
      alert("Failed to upload profile picture");
    } finally {
      setUploading(false);
    }
  };

  // for logout
  const handleLogout = async () => {
    try {
      // console.log("Cookies before logout:", Cookies.get());
      await logout();
      Cookies.remove("authToken", { path: "/" });

      // console.log("Cookies after logout:", Cookies);
      localStorage.clear();
      sessionStorage.clear();
      window.location.reload();
      navigate("/login");
      // setTimeout(() => {

      // }, 10);
      toast.success("Logged out successfully!");
    } catch (error) {
      toast.error("Logout failed: " + error.message);
    }
  };



  return (
    <div className="user-profile-section">
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-lg-7 user-profile">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="profile-icon d-flex flex-column justify-content-center align-items-center mb-4">
                  {/* Display the uploaded or fetched profile picture */}
                  <img
                    src={getImage || "/assets/icon/profile.png"}
                    alt="User Avatar"
                    className="avatar"
                    style={{
                      width: "150px",
                      height: "150px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "2px solid #ddd",
                    }}
                  />
                  <div className="mt-3 d-flex align-items-end justify-content-center gap-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="form-control"
                    />
                    <button
                      className="btn mt-2" style={{ backgroundColor: "var(--primary-color)", color: 'white' }}
                      onClick={uploadProfilePicture}
                      disabled={uploading || customAlert}
                    >
                      {uploading ? "Uploading..." : "Upload"}
                    </button>
                  </div>
                  <div className={customAlert ? "alert alert-danger alert-dismissible fade show d-flex w-100 p-1 px-2 mt-2 customAlertboxshow" : "alert alert-danger alert-dismissible fade show w-100 p-1 px-2 mt-2 customAlertboxhide"} role="alert">
                    <p className="m-0">Please select an image first!</p>
                    {/* <button type="button" className="bg-transparent ms-auto" onClick={() => { setCustomalert(false) }}><i class="fa-solid fa-xmark"></i></button> */}
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="profile-card">
                  {loadingDelay ? (
                    <div className="spinner-container d-flex justify-content-center align-items-center">
                      <div
                        className="spinner-border text-warning border-1 mt-5"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                    </div>
                  ) : user ? (
                    <div >
                      <h1>User Profile</h1>
                      <p>
                        <strong>Name:</strong> {user.fullName}
                      </p>
                      <p>
                        <strong>Email:</strong> {user.email}
                      </p>
                      <p>
                        <strong>Last Login:</strong>{" "}
                        {new Date(user.lastLogin).toLocaleString()}
                      </p>
                    </div>
                  ) : (
                    <p>No user data found.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Existing Profile Buttons */}
            <div className="profile-btn-box">
              <div className="row mt-4">
                <div className="col-lg-6 text-center mb-4">
                  <a
                    className="btn2 d-block"
                    href="#"
                    data-bs-toggle="modal"
                    data-bs-target="#updateProfileModal"
                  >
                    Update Profile
                  </a>
                </div>

                <div className="col-lg-6 text-center mb-4">
                  <a
                    className="btn1 d-block"
                    href="#"
                    data-bs-toggle="modal"
                    data-bs-target="#changePasswordModal"
                  >
                    Change Password
                  </a>
                </div>
                <div className="col-lg-6 text-center custom_logout_btn">
                  <a
                    className="btn1 d-block"
                    onClick={handleLogout}
                  >
                    Logout
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Existing Modals */}
      <ChangePassword />
      <UpdateProfile />
    </div>
  );
};

export default UserProfile;

