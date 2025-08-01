import axios from 'axios';
import { useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { clearcart } from '../../Apis/apiHandlers';

const PaymentSuccess = () => {
    // &PayerID=${payerId}
    const [searchParams] = useSearchParams()
    const location = useLocation();

    const sucessResponse = async (token) => {
        if (token) {
            // console.log("Extracted Token:", token);
            const res = await axios.get(`https://jbmilitaryantiques.com.au/api/v1/paypal/payment-success?token=${token}`)
            // console.log("cancel response : ",res)
            // setMessage()
            // const token = localStorage.getItem("token") 
            // console.log("clearcartres : ",clearcartres)
          } else {
            console.log("No token found in URL");
          }
    }

    useEffect(() => {
        const token = searchParams.get("token");
        const payerId = searchParams.get("PayerID");
        // console.log(payerId)
        sucessResponse(token)
    }, [searchParams]);

    const clearCart = async() => {
        const token = localStorage.getItem("token")
        console.log(token)
        await clearcart(token);
        console.log("cart cleared !")
    }

    useEffect(()=>{
        clearCart()
    },[location.pathname])

    return (
        <div className="container-fluid d-flex justify-content-center align-items-center p-3 py-5">
            <div className="card text-center shadow-lg p-3 my-5 p-md-5 w-100 mx-auto" style={{ maxWidth: "500px" }}>
                <div className="card-body">
                    <div className="mb-3">
                        <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '48px' }}></i>
                    </div>
                    <h2 className="text-success">Payment Successful</h2>
                    <p className="mt-3 text-muted">
                        Your payment has been processed successfully. You can check your order details in your orders section.
                    </p>
                    <Link to="/orders" className="btn btn-primary mt-3">
                        Go to My Orders
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;
