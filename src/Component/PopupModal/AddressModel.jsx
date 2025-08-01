import React, { useEffect, useState } from 'react';
import $ from 'jquery'; 
import 'jquery-validation';
import { createaddress } from '../../Apis/apiHandlers';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function AddressModal() {
  const [formError, setFormError] = useState(null);

  useEffect(() => {
    $('#addressForm').validate({
      rules: {
        country: { required: true },
        address: { required: true },
        suburb: { required: true },
        state: { required: true },
        pinCode: {
          required: true,
          digits: true,
          minlength: 4,
          maxlength: 8,
        },
        phoneNo: {
          required: true,
          digits: true,
          minlength: 6,
          maxlength: 15,
        },
      },
      messages: {
        country: { required: "Please enter your country" },
        address: { required: "Please enter your street address" },
        suburb: { required: "Please enter your suburb" },
        state: { required: "Please enter your state" },
        pinCode: {
          required: "Please enter your pincode",
          digits: "Pincode must be numeric",
          minlength: "Pincode must be at least 4 digits",
          maxlength: "Pincode cannot be more than 8 digits",
        },
        phoneNo: {
          required: "Please enter your phone number",
          digits: "Phone number must be numeric",
          minlength: "Phone number must be at least 6 digits",
          maxlength: "Phone number cannot be more than 15 digits",
        },
      },
      errorClass: 'is-invalid',
      validClass: 'is-valid',
      submitHandler: async function (form, event) {
        // Prevent the form's default submit behavior
        event.preventDefault();

        const formData = new FormData(form);
        const payload = {
          country: formData.get('country'),
          address: formData.get('address'),
          suburb: formData.get('suburb'),
          state: formData.get('state'),
          pinCode: formData.get('pinCode'),
          phoneNo: formData.get('phoneNo'),
        };

        try {
          const token = localStorage.getItem("token");  // Get token at runtime
          // console.log("address token : ",token)
          if (!token) throw new Error("Token not found");  // Handle case where token is missing
      
          // Call API handler with token
          const response = await createaddress(payload, token);
      
          toast.success('Address saved successfully!');
          form.reset();
      } catch (error) {
          setFormError('An error occurred while saving your address. Please try again.');
      } finally {
          window.location.reload();
      }
        
      }
    });
  }, []);

  return (
    <>
      {/* ToastContainer for displaying toasts */}
      <ToastContainer />

      {/* Modal */}
      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">Enter Address</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              {/* Modal content */}
              {formError && <div className="alert alert-danger">{formError}</div>}
              <form id="addressForm">
                <div className="row">
                  {/* Country */}
                  <div className="col-lg-6 mb-3">
                    <div className="custom-input-container">
                      <input type="text" name="country" className="custom-input" onInput={(e) => e.target.value = e.target.value.replace(/[0-9]/g, '')}/>
                      <label htmlFor="country" className="custom-label">Country</label>
                    </div>
                  </div>

                  {/* Street Address */}
                  <div className="col-lg-6 mb-3">
                    <div className="custom-input-container">
                      <input type="text" name="address" className="custom-input" />
                      <label htmlFor="address" className="custom-label">Street Address</label>
                    </div>
                  </div>

                  {/* Suburb */}
                  <div className="col-lg-6 mb-3">
                    <div className="custom-input-container">
                      <input type="text" name="suburb" className="custom-input" onInput={(e) => e.target.value = e.target.value.replace(/[0-9]/g, '')}/>
                      <label htmlFor="suburb" className="custom-label">Suburb</label>
                    </div>
                  </div>

                  {/* State */}
                  <div className="col-lg-6 mb-3">
                    <div className="custom-input-container">
                      <input type="text" name="state" className="custom-input" onInput={(e) => e.target.value = e.target.value.replace(/[0-9]/g, '')}/>
                      <label htmlFor="state" className="custom-label">State</label>
                    </div>
                  </div>

                  {/* postal code */}
                  <div className="col-lg-6 mb-3">
                    <div className="custom-input-container">
                      <input type="text" name="pinCode" className="custom-input" maxLength="8" onInput={(e) => e.target.value = e.target.value.replace(/\D/g, '')}/>
                      <label htmlFor="pinCode" className="custom-label">Postal Code</label>
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="col-lg-6 mb-3">
                    <div className="custom-input-container">
                    <input
                      type="text"
                      name="phoneNo"
                      className="custom-input"
                      maxLength="15"
                      onInput={(e) => e.target.value = e.target.value.replace(/\D/g, '')}
                    />
                      <label htmlFor="phoneNo" className="custom-label">Phone Number</label>
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              <button type="submit" className="btn btn-primary save-address-btn" form="addressForm">Save Address</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
