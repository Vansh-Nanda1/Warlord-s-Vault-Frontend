import { useState } from "react";
import { Modal, Button } from "react-bootstrap";
import { verifyOtpSignup } from "../../Apis/apiHandlers";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from "react-router-dom";

export default function OtpVerificationSignup() {
  const [verificationCode, setVerificationCode] = useState(new Array(6).fill(""));
  const [showModal, setShowModal] = useState(true);
  const navigate = useNavigate()

  const handleChange = (element, index) => {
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

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const newCode = [...verificationCode];
      newCode[index] = ""; // Clear the current box
      setVerificationCode(newCode);

      // Move focus to the previous input box if it exists
      if (e.target.previousSibling) {
        e.target.previousSibling.focus();
      }
    }
  };

  const handleSubmit = async () => {
    const enteredCode = verificationCode.join("");
    // console.log("Entered Verification Code:", enteredCode);
  
    if (enteredCode.length !== 6) {
      toast.error("Please enter all 6 digits.");
      return;
    }
  
    try {
      const response = await verifyOtpSignup({ verificationCode: enteredCode });
      
      // Check if the response is valid and has the expected structure
      // console.log("verify -- ",response)
        if (response.message == "OTP verified successfully.") {
          // console.log("Verification Successful:", response.data);
          toast.success("Verification Successful!");
          navigate("/")
          setShowModal(false);

        } 
        // else {
        //   console.error("Verification Failed:", response.data.message);
        //   toast.error("Verification failed. Please try again.");
        // }
    } catch (error) {
      // console.error("Error during verification:", error);
      toast.error("An error occurred. Please try again later.");
    }
  };
  

  return (
    <div className="OtpVerificationSignup-section">
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header>
          <Modal.Title className="model-tittle">OTP Verification</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="text-center">Please enter the 6-digit verification code sent to your email.</p>
          <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
            {verificationCode.map((_, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                value={verificationCode[index]}
                onChange={(e) => handleChange(e.target, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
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
        </Modal.Body>
        <Modal.Footer>
          {/* <Button variant="secondary cancel-btn" onClick={() => setShowModal(false)}>
            Cancel
          </Button> */}
          <Button variant="primary verifyOTP-btn" onClick={handleSubmit}>
            Verify Code
          </Button>
        </Modal.Footer>
      </Modal>
      {/* <ToastContainer /> */}
    </div>
  );
}
