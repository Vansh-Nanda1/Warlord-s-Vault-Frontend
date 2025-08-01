import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { Offcanvas } from 'bootstrap';
import { useSelector } from 'react-redux';
import img from "/assets/logo.png"

export default function MobileMenu() {
  const [isMedalsOpen, setIsMedalsOpen] = useState(false); // State to toggle Medals section
  const { isAuthenticated } = useSelector(
    (state) => state.user
  );
  // console.log(isAuthenticated)

  const hideOffcanvas = () => {
    const offcanvasElement = document.getElementById('offcanvasExample');
    const offcanvasInstance = Offcanvas.getInstance(offcanvasElement);
    if (offcanvasInstance) {
      offcanvasInstance.hide();
    }

    // Remove the 'show' class and set display to 'none' for the backdrop
    const backdrop = document.querySelector('.offcanvas-backdrop');
    if (backdrop) {
      backdrop.classList.remove('show');
      backdrop.style.display = 'none';
    }
  };

  // Function to toggle the Medals accordion
  const toggleMedalsAccordion = () => {
    setIsMedalsOpen(prevState => !prevState);
  };



  return (
    <>
      <div className="offcanvas offcanvas-end mobil_menu_wrapper d-lg-none d-block" tabIndex="-1" id="offcanvasExample"
        aria-labelledby="offcanvasExampleLabel">
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="offcanvasExampleLabel">
            <img src={img} alt="logo" className="img-fluid" />
          </h5>
          <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>

        <div className="accordion accordion-flush pb-5" id="accordionFlushExample">
          {/* Home */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingHome">
              <Link to="/" className="accordion-button accordion-button-2" onClick={hideOffcanvas}>Home</Link>
            </h2>
          </div>
          {/* Profile */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingHome">
              {
                isAuthenticated ? <Link to="/profile" className="accordion-button accordion-button-2" onClick={hideOffcanvas}>Profile</Link> : <Link to="/login" className="accordion-button accordion-button-2" onClick={hideOffcanvas}>Login</Link>
              }
            </h2>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header" id="headingHome">
              <Link to="/orders" className="accordion-button accordion-button-2" onClick={hideOffcanvas}>My Orders</Link>
            </h2>
          </div>


          <div className="accordion-item">
            <h2 className="accordion-header" id="headingHome">
              <Link to="/productcategorized/67caac47564f3d23758248c2" className="accordion-button accordion-button-2" onClick={hideOffcanvas}>Replica Guns</Link>
            </h2>
          </div>

          {/* Shop */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingShop">
              <Link to="/shop" className="accordion-button accordion-button-2" onClick={hideOffcanvas}>Categories</Link>
            </h2>
          </div>

          {/* Wishlist */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingAbout">
              <Link to="/wishlist" className="accordion-button accordion-button-2" onClick={hideOffcanvas}>Wishlist</Link>
            </h2>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header">
              <Link to="/customizemedal" className="accordion-button accordion-button-2" onClick={hideOffcanvas}>Customize Medal</Link>
            </h2>
          </div>

          {/* Upcoming Auctions */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingAuctions">
              <Link to="/upcomingauction" className="accordion-button accordion-button-2" onClick={hideOffcanvas}>Auctions</Link>
            </h2>
          </div>

          {/* Medal Mounting */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingAuctions">
              <Link to="/medalmounting" className="accordion-button accordion-button-2" onClick={hideOffcanvas}>Medal Mounting & Research</Link>
            </h2>
          </div>

          {/* Selling */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingSelling">
              <Link to="/sell-to-us" className="accordion-button accordion-button-2" onClick={hideOffcanvas}>Selling?</Link>
            </h2>
          </div>

          {/* Sold Items */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingSoldItems">
              <Link to="/solditems" className="accordion-button accordion-button-2" onClick={hideOffcanvas}>Sold Items</Link>
            </h2>
          </div>

          {/* About */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingAbout">
              <Link to="/aboutpage" className="accordion-button accordion-button-2" onClick={hideOffcanvas}>About</Link>
            </h2>
          </div>

          {/* Contact */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingContact">
              <Link to="/contact" className="accordion-button accordion-button-2" onClick={hideOffcanvas}>
                Contact
              </Link>
            </h2>
          </div>
        </div>
      </div>
    </>
  );
}
