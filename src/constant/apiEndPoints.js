import { customizemedal } from "../Apis/apiHandlers";

export const Endpoints = {
  LogIn: "user/login",
  logout: "user/logout",
  ForgotPassWord: "user/forgot-password",
  Register: "user/signup",
  // VERIFY OTP FOR SIGNUP
  verifytopsignup: "user/verify",
  Profile: "user/profile",
  otpverify: "user/forgot-password/verify",
  resetpassword: "user/forgot-password/reset",
  categoriesslilider: "categories/categories-with-products",
  allproducts: "products/allProducts",
  
  getSpecificProduct: "products",

  allcatagories: "categories",
  categoryIdProducts: "categories/products",
  newsletter: "newsletter/subscribe",
  contactus: "contactus/contact",
  soldproducts: "products/soldProducts",
  sellingrequest: "sellRequest/submit",


  // ADD TO CART
  addtocart: "cart/add",
  getcart: "cart",
  removetocart: "cart/remove",
  updatecartitem: "cart/update",

  //add to wishlist
  addtowishlist: "wishlist/add",
  getallwishlist: "wishlist",
  removewishlist: "wishlist/remove",
  clearwishlist: "wishlist/clear",

  // change password in login case
  loginforgetpassword: "user/password/forgot",
  loginresetpassword: "user/password/reset",
  updateprofile: "user/profile/update",

  // orders
  createaddress:"address/save",
  getaddress:"address", 
  createorder: "orders/create",
  checkoutorder: "orders/checkout",
  getorder: "orders/user",
  specificorder: "orders",
  cancelorder: "/orders/cancel",

  // Auction
  getpastauctions: "auction/past",
  getupcomingauction: "auction/all",

  
  //Customized Medal
  customizemedal: "medal/purchase",


  //search
  searchitems: "products/search",


  //payment
  createpayemt: "paypal/create-payment",

  //customizeproduct
  customizeproduct: "products/customize-product",

  // clear cart
  clearcart : "cart/clear"
};
