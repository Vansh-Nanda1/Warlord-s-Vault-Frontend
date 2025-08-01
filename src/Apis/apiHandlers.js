import { Endpoints } from "../constant/apiEndPoints";
import { api } from "./api";

const token = localStorage.getItem("token"); 
export const Login = async (payload) => {
  return await api.post(Endpoints.LogIn, payload,{ withCredentials: true });
};

export const logout = async () => {
  return await api.post(Endpoints.logout,{ withCredentials: true });
};

export const Profile = async (token) => {
    return await api.get(Endpoints.Profile, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        withCredentials: true 
    });
};

export const forgotPassword = async (email) => {
  return await api.post(Endpoints.ForgotPassWord, { email });
};

export const Register = async (payload) => {
  return await api.post(Endpoints.Register, payload);
};

export const LogiProductlinst = async () => {
  return await api.get(Endpoints.Prducty);
};

export const otpverify = async (payload) => {
  return await api.post(Endpoints.otpverify, payload);
};

export const resetpassword = async (payload) => {
  return await api.post(Endpoints.resetpassword, payload);
};

export const categoriesslilider = async () => {
  return await api.get(Endpoints.categoriesslilider);
};

export const fetchCategoryProducts = async (categoryId) => {
  return await api.get(`${Endpoints.categoriesslilider}/${categoryId}`);
};


export const allproducts = async (page = 1, limit = 10) => {
  return await api.get(`${Endpoints.allproducts}?page=${page}&limit=${limit}`);
};

export const allcategories = async () => {
  return await api.get(Endpoints.allcatagories);
};

export const categoryIdProducts = async (id, page = 1, limit = 10, sortBy = "") => {
  let url = `${Endpoints.categoryIdProducts}/${id}?page=${page}&limit=${limit}`;

  if (sortBy) {
    url += `&sort=${sortBy}`;
  }

  return await api.get(url);
};

export const newsletter = async (payload) => {
  return await api.post(Endpoints.newsletter,payload);
};

export const contactus = async (payload) => {
  return await api.post(Endpoints.contactus,payload);
};
export const soldproducts= async (page = 1, limit = 10, sortBy = "") => {
  let urlSold = `${Endpoints.soldproducts}/?page=${page}&limit=${limit}`;
  if (sortBy) {
    urlSold += `&sort=${sortBy}`;
  }
  return await api.get(urlSold);
};


// sellingrequest

export const sellingrequest = async (payload,token) => {
  return await api.post(Endpoints.sellingrequest, payload, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
      imageType: "sellRequest",
    },
    withCredentials: true,  
  });
};


// cart api
export const addtocart = async (payload,token) => {
  return await api.post(Endpoints.addtocart, payload, {
      withCredentials: true,
      headers: {
          Authorization: `Bearer ${token}`,
      },
  });
};


export const clearcart = async (token) => {
  return await api.delete(`${Endpoints.clearcart}`, {
    withCredentials: true,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}


export const getAllCart = async (token) => {
  // console.log("token getAllCart : ", token);

  return await api.get(Endpoints.getcart, {
      withCredentials: true,
      headers: {
          Authorization: `Bearer ${token}`,
      },
  });
};



// export const removetocart = async (id) => {
//   return await api.delete(`${Endpoints.removetocart}/${id}`);
// };
export const removetocart = async (id, type, token) => {

  return await api.delete(`${Endpoints.removetocart}/${id}/${type}`, {
      headers: {
          Authorization: `Bearer ${token}`,
      }
  });
};


export const updateCartItem = async (id,payload) => {
  return await api.put(`${Endpoints.updatecartitem}/${id}`,payload, {
    headers: {
        Authorization: `Bearer ${token}`,
    }
});
};


// wishlist api

export const addtowishlist = async (payload,token) => {
  return await api.post(Endpoints.addtowishlist, payload, {
      withCredentials: true,
      headers: {
          Authorization: `Bearer ${token}`,
      },
  });
};


export const getallWishlist = async (token) => {
  return await api.get(Endpoints.getallwishlist, {
      withCredentials: true,
      headers: {
          Authorization: `Bearer ${token}`,
      },
  });
};


export const removewishlist = async (id,token) => {
  return await api.delete(`${Endpoints.removewishlist}/${id}`, {
      withCredentials: true,
      headers: {
          Authorization: `Bearer ${token}`,
      },
  });
};


export const clearwishlist = async (token) => {
  return await api.delete(`${Endpoints.clearwishlist}`, {
    withCredentials: true,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};



// change password in login case 

export const loginResetPasswordAPI = async (payload, token) => { 
  return await api.post(Endpoints.loginresetpassword, payload, {
      withCredentials: true,
      headers: {
          Authorization: `Bearer ${token}`,
      },
  });
};


export const loginForgetPassword = async () => {
  return await api.post(Endpoints.loginforgetpassword,{ withCredentials: true});
};

export const updateProfileAPI = async (payload, token) => {
  return await api.patch(Endpoints.updateprofile, payload, {
      headers: {
          Authorization: `Bearer ${token}`,
      },
  });
};

export const getaddress = async (token) => {
  return await api.get(Endpoints.getaddress, {
      withCredentials: true,
      headers: {
          Authorization: `Bearer ${token}`,
      },
  });
};

export const createaddress = async (payload, token) => {
  return await api.post(Endpoints.createaddress, payload, {
      withCredentials: true,
      headers: {
          Authorization: `Bearer ${token}`,
      },
  });
};




  // VERIFY OTP FOR SIGNUP

export const verifyOtpSignup = async (payload) => {
  return await api.post(Endpoints.verifytopsignup, payload);
};


// orders Apis

export const createOrder = async (payload, token) => {
  return await api.post(Endpoints.createorder, payload, {
      withCredentials: true,
      headers: {
          Authorization: `Bearer ${token}`,
      },
  });
};

export const checkoutorder = async (id,token) => {
  return await api.get(`${Endpoints.checkoutorder}/${id}`, {
      withCredentials: true,
      headers: {
          Authorization: `Bearer ${token}`,
      },
  });
};


export const getorder = async (token, page = 1, limit = 10) => {
  return await api.get(`${Endpoints.getorder}?page=${page}&limit=${limit}`, {
      withCredentials: true,
      headers: {
          Authorization: `Bearer ${token}`,
      },
  });
};


export const specificorder = async (id,token) => {
  return await api.get(`${Endpoints.specificorder}/${id}`, {
      headers: {
          Authorization: `Bearer ${token}`,
      }
  });
};


export const cancelorder = async (id, reason, token) => {
  return await api.post(`${Endpoints.cancelorder}/${id}`, { reason },{
    headers: {
        Authorization: `Bearer ${token}`,
    }
});
};

// specific product
export const getSpecificProduct = async (id) => {
  return await api.get(`${Endpoints.getSpecificProduct}/${id}`);
};

// past auctions
export const getpastauctions = async (token) => {
  return await api.get(`${Endpoints.getpastauctions}`,{
    headers: {
        Authorization: `Bearer ${token}`,
    }
});
};

// upcoming auction
export const getupcomingauction = async (token) => {
  return await api.get(`${Endpoints.getupcomingauction}`,{
    headers: {
        Authorization: `Bearer ${token}`,
    }
});
};


 //Customized Medal
 export const customizemedal = async (orderData, token) => {
  return await api.post(
      Endpoints.customizemedal,
      orderData,
      {
          headers: {
              Authorization: `Bearer ${token}`,
          }
      }
  );
};


//search
// export const searchitems = async (key) => {
//   return await api.get(`${Endpoints.searchitems}?productKeyword=${key}&categoryKeyword=${key}`);
// };

export const searchitems = async (key, page = 1, limit = 12) => {
  return await api.get(`${Endpoints.searchitems}?productKeyword=${key}&categoryKeyword=${key}&page=${page}&limit=${limit}`);
};

//create-paymet
export const createpayemt = async (payload, orderId, token) => {
  // console.log("Payload:", payload);
  // console.log("Order ID:", orderId);
  
  return await api.post(`${Endpoints.createpayemt}/${orderId}`, payload, {
    headers: {
        Authorization: `Bearer ${token}`,
    }
});
};

export const customizeproduct = async (payload,id,token) => {
  // console.log("payload : ",payload)
  // console.log("id : ",id)
  // console.log("token : ",token)
  return await api.post(`${Endpoints.customizeproduct}/${id}`, payload, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
}


