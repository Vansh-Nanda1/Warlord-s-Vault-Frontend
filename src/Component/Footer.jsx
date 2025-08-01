import React from "react";
import { Link } from "react-router-dom";
import img1 from "/assets/Banner/footer.webp";
import img2 from "/assets/logo.webp";

export default function Footer() {
  return (
    <>
      <div className="footer_wrapper">
        <div className="footer_banner position-relative">
          <img src={img1} alt="" />
          <div className="inner-content">
            <div className="container-fluid pt-2">
              <div className="row">
                <div className="col-lg-2 col-xl-2 logo_bxs position-relative">
                  <div className="logo position-absolute customFooterImg">
                    <img src={img2} alt="img" />
                  </div>
                  <div className="d-flex flex-column align-items-start customFooterIconsDiv">
                    <p className="w-100 text-center">Follow Us</p>
                    <div className="icon_bx d-flex gap-2">
                      <a className="footerIcons" target="_blank" href="https://www.youtube.com/@jbmilitaryantiques2351">
                        <i className="fab fa-youtube"></i>
                      </a>
                      <a className="footerIcons" target="_blank" href="https://www.facebook.com/people/JB-Military-Antique-Auctions/100071615363458/">
                        <i className="fab fa-facebook-f"></i>
                      </a>
                      <a className="footerIcons" target="_blank" href="https://www.instagram.com/jb_military_antique_auctions/?igsh=MTkycGV6bmgzdzB5">
                        <i className="fab fa-instagram"></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-3 col-xl-3">
                  <div className="menu_headin">
                    <h3>Navigation</h3>
                    <ul>
                      <li className="mt-3">
                        <Link to="/shop">Categories</Link>
                      </li>
                      <li>
                        <Link to="/medalmounting">Medal Mounting & Research</Link>
                      </li>
                      <li>
                        <Link to="/upcomingauction">Upcoming Auctions & Catalogues</Link>
                      </li>
                      <li>
                        <a href="/absentee-phone-bid-form">Absentee/Phone Bid Form</a>
                      </li>
                      <li>
                        <Link to="/sell-to-us">Selling?</Link>
                      </li>
                      <li>
                        <Link to="/solditems">Sold Items</Link>
                      </li>
                      <li>
                        <Link to="/aboutpage">About</Link>
                      </li>
                    </ul>
                    {/* <div className="d-flex flex-column align-items-start customFooterIconsDiv">
                      <p>Follow Us</p>
                      <div className="icon_bx d-flex gap-2">
                        <a className="footerIcons" target="_blank" href="https://www.youtube.com/@jbmilitaryantiques2351">
                          <i className="fab fa-youtube"></i>
                        </a>
                        <a className="footerIcons" target="_blank" href="https://www.facebook.com/people/JB-Military-Antique-Auctions/100071615363458/">
                          <i className="fab fa-facebook-f"></i>
                        </a>
                        <a className="footerIcons" target="_blank" href="https://www.instagram.com/jb_military_antique_auctions/?igsh=MTkycGV6bmgzdzB5">
                          <i className="fab fa-instagram"></i>
                        </a>
                      </div>
                    </div> */}
                  </div>
                </div>
                <div className="col-lg-4 col-xl-4">
                  <div className="menu_headin">
                    <h3>Contact Us</h3>
                    <ul className="contact_info mt-2">
                      <li>
                        <a href="tel:0892765113">
                          <span>
                            <i class="fas fa-phone-alt"> </i> T: 08 9276
                            5113
                          </span>
                        </a>
                      </li>
                      <li>
                        <a href="tel:0478639410">
                          <span>
                            <i class="fas fa-mobile"></i> P: 0478 639 410
                          </span>
                        </a>
                      </li>
                      <li>
                        <a href="mailto:jamey@jbmilitaryantiques.com.au">
                          <span>
                            <i class="fas fa-envelope"></i>{" "}
                            jamey@jbmilitaryantiques.com.au
                          </span>
                        </a>
                      </li>
                      <li>
                        <a href="https://www.google.com/maps?q=2/135+Russell+St,+6062,+Morley,+WA"
                          target="_blank"
                          rel="noopener noreferrer">
                          <span>
                            <i class="fas fa-map-marker-alt"></i> 2/135 Russell
                            St, Morley, Western Australia, 6062
                          </span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-3 col-xl-3">
                  <div className="map_bx">
                    <iframe
                      title="Google Map"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3387.2053899543166!2d115.89684137457746!3d-31.901016419844794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a32ba8fc3086fa1%3A0x7c7e6d35dad057dd!2sJB%20Military%20Antiques!5e0!3m2!1sen!2sin!4v1729925251534!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      className="p-2"
                    ></iframe>
                  </div>
                </div>
              </div>
              <div className="row bootom">
                <div className="col-lg-6 col-xl-6">
                  <div className="copy-right">
                    <p>Copyright © <span>2025</span>, Designed by <a target="_blank" href="https://webpristine.com/">Webpristine Technologies</a></p>
                  </div>
                </div>
                <div className="col-lg-6 col-xl-6">
                  <div className="bottom_menu">
                    <Link to="return-policies">Returns Policy</Link>
                    <Link to="terms-condition">Terms & Conditions</Link>
                    <Link to="shippingdispatch">Shipping & Dispatch</Link>
                    {/* <Link to="https://www.ebay.com.au/str/nathansmilitarystore">Shop now on EBAY</Link> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
