import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const PaymentFailed = () => {
    const [searchParams] = useSearchParams();
    const [message,setMessage] = useState()

    const failedResponse = async (token) => {
        if (token) {
            // console.log("Extracted Token:", token);
            const res = await axios.get(`https://jbmilitaryantiques.com.au/api/v1/paypal/payment-cancel?token=${token}`)
            // console.log("cancel response : ",res.data.message)
            setMessage(res.data.message)
          } else {
            console.log("No token found in URL");
          }
    }

    useEffect(() => {
        const token = searchParams.get("token");
        failedResponse(token)
      }, [searchParams]);

    return (

        <div className="container-fluid d-flex justify-content-center align-items-center vh-100 p-3">
            <div className="card text-center shadow-lg p-3 p-md-5 w-100 mx-auto" style={{ maxWidth: "500px" }}>
                <div className="card-body">
                    <div className="mb-3">
                        <i className="bi bi-exclamation-triangle-fill text-danger" style={{ fontSize: '48px' }}></i>
                    </div>
                    <h2 className="text-danger">
                        {message === "Payment cancelled by the user." ? "Payment Cancelled" : "Payment Failed"}
                    </h2>
                    <p className="mt-3 text-muted">
                        {message === "Payment cancelled by the user."
                            ? "You cancelled the payment process. Please try again if you wish to complete your purchase."
                            : "Oops! Something went wrong with your payment. Please try again."}
                    </p>
                    <Link to="/cart" className="btn btn-primary mt-3">
                        Return to Cart
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentFailed;
