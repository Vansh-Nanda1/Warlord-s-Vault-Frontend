
import "./App.css";
import "./responsive.css";
import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


import Layout from "./Component/Layout";
import Banner from "./Component/Banner";
import CategoriesProducts from "./Component/CategoriesProducts";
import CategoriesSlider from "./Component/CategoriesSlider";
import Auction from "./Component/Auction";
import About from "./Component/About";
import Testimonial from "./Component/Testimonial";
import Newsletter from "./Component/Newsletter";
import Shop from "./Component/Shop/Shop";
import AboutPage from "./Component/About/AboutPage";
import SoldItems from "./Component/SoldItems/SoldItems";
import Contact from "./Component/Contact/Contact";
import CustomizeMadel from "./Component/CustomizeMadel/CustomizeMadel";
import ProductDetails from "./Component/ProductDetails/ProductDetails";
import AuctionPage from "./Component/Auction/AuctionPage";
import SellerCondition from "./Component/TermsAndConditions/SellerCondition";
import BuyerCondition from "./Component/TermsAndConditions/BuyerCondition";
import AbsenteeCondition from "./Component/TermsAndConditions/AbsenteeCondition";
import Selling from "./Component/Selling/Selling";
import Login from "./Component/Modal/LogIn";
import UserProfile from "./Component/UserProfile/UserProfile";
import WishlistPage from "./Component/Wishlist/WishlistPage";
import AddToCart from "./Component/AddToCart/AddToCart";
import { ResetPassword } from "./Component/Modal/ResetPassword";
import PrivateRoutes from "./Component/PrivateRoutes/PrivateRoutes";
import MedalMounting from "./Component/MedalMounting/MedalMounting";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import OtpVerificationSignup from "./Component/Modal/OtpVerificationSignup";
import ProductCategorized from "./Component/ProductCategorized";
import SearchPage from "./Component/SearchPage";
import { Checkout } from "./Component/Checkout/Checkout";
import MedalPayment from "./Component/MedalPaymet/MedalPayment";
import PaymentSuccess from "./Component/Payment/PaymentSuccess";
import PaymentFailed from "./Component/Payment/PaymenyFailed";
import ReturnPolicies from "./Component/ReturnPolicies";
import TermsAndCondition from "./Component/TermsAndCondition";
import ShippingDispatch from "./Component/ShippingDispatch";
import CustomProductDetails from "./Component/CustomProductDetail/ProductDetails";
import Refund from "./Component/Refund/Refund";
import AutoLogout from "./Component/AutoLogout";


const Orders = lazy(() => import("./Component/Orders/Orders"));
const SpecificOrder = lazy(() => import("./Component/Orders/SpecificOrder"));

function App() {
  return (
    <>
      <Router>
        <AutoLogout />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Banner />} />
            <Route path="categories-slider" element={<CategoriesSlider />} />
            <Route path="categories-products" element={<CategoriesProducts />} />
            <Route path="auction" element={<Auction />} />
            <Route path="about" element={<About />} />
            <Route path="testimonial" element={<Testimonial />} />
            <Route path="newsletter" element={<Newsletter />} />
            <Route path="shop" element={<Shop />} />
            <Route path="aboutpage" element={<AboutPage />} />
            <Route path="solditems" element={<SoldItems />} />
            <Route path="contact" element={<Contact />} />
            <Route path="medalmounting" element={<MedalMounting />} />

            <Route path="/productdetails/:id" element={<ProductDetails />} />,
            <Route path="/customdetailedpage/:id" element={<CustomProductDetails />} />,
            <Route path="upcomingauction" element={<AuctionPage />} />
            <Route path="seller-terms-conditions" element={<SellerCondition />} />
            <Route path="buyer-terms-conditions" element={<BuyerCondition />} />
            <Route path="reset-password" element={<ResetPassword />} />
            <Route path="absentee-phone-bid-form" element={<AbsenteeCondition />} />
            <Route path="login" element={<Login />} />
            <Route path="signupverification" element={<OtpVerificationSignup />} />
            <Route path="productcategorized/:id" element={<ProductCategorized />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="return-policies" element={<ReturnPolicies />} />
            <Route path="terms-condition" element={<TermsAndCondition />} />
            <Route path="shippingdispatch" element={<ShippingDispatch />} />
            <Route path="sell-to-us" element={<Selling />} />

            <Route element={<PrivateRoutes />}>
              <Route path="medalpayemt" element={<MedalPayment />} />
              <Route path="profile" element={<UserProfile />} />
              <Route path="wishlist" element={<WishlistPage />} />
              <Route path="cart" element={<AddToCart />} />
              <Route path="customizemedal" element={<CustomizeMadel />} />
              <Route path="checkout/:id" element={<Checkout />} />
              <Route path="success" element={<PaymentSuccess />} />
              <Route path="failed" element={<PaymentFailed />} />
              <Route path="refund" element={<Refund />} />
              <Route
                path="orders"
                element={
                  <Suspense fallback={<div className="text-center mt-5">Loading Orders...</div>}>
                    <Orders />
                  </Suspense>
                }
              />
              <Route
                path="detailorder/:id"
                element={
                  <Suspense fallback={<div className="text-center mt-5">Loading Order Details...</div>}>
                    <SpecificOrder />
                  </Suspense>
                }
              />
            </Route>
          </Route>
        </Routes>
      </Router>
      {/* <ToastContainer position="top-right" autoClose={2000} /> */}
    </>
  );
}

export default App;

