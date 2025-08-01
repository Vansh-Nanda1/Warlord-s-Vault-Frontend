import React, { useRef } from "react";
import OwlCarousel from "react-owl-carousel";
import { Link } from "react-router-dom";
import Carousel from "react-multi-carousel";
import img1 from '/assets/gallery/webp/first_42.webp';
import img2 from "/assets/gallery/webp/sec_43.webp";
import img3 from "/assets/gallery/webp/third_44.webp";
import img4 from '/assets/gallery/webp/29.webp';
import img5 from "/assets/gallery/webp/28.webp";
import img6 from "/assets/gallery/webp/27.webp";
import img7 from '/assets/gallery/webp/25.webp';
import img8 from "/assets/gallery/webp/24.webp";
import img9 from "/assets/gallery/webp/23.webp";
import img10 from "/assets/gallery/webp/16.webp";
import img11 from "/assets/gallery/webp/14.webp";
import img12 from "/assets/gallery/webp/13.webp";
import img13 from '/assets/gallery/webp/12.webp';
import img14 from "/assets/gallery/webp/11.webp";
import img15 from "/assets/gallery/webp/6.webp";
import img16 from "/assets/gallery/webp/5.webp";
import img17 from '/assets/gallery/webp/2.webp';
import img18 from '/assets/gallery/webp/1.webp';
import img19 from '/assets/gallery/webp/1_11zon.webp';
import img20 from "/assets/gallery/webp/3_11zon.webp";
import img21 from "/assets/gallery/webp/7_11zon.webp";
import img22 from "/assets/gallery/webp/card2_11zon.webp";





export default function Auction() {
  const carouselRef = useRef(null);

  const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 1000 }, items: 1 },
    desktop: { breakpoint: { max: 1000, min: 768 }, items: 1 },
    tablet: { breakpoint: { max: 768, min: 480 }, items: 1 },
    mobile: { breakpoint: { max: 480, min: 0 }, items: 1 },
  };

  return (
    <>
      <div className="auction_wrapper py-5">
        <div className="container-fluid p-0">
          <div className="wrapper">
            <div className="row px-4 g-4">
              <div className="col-lg-6 col-xl-6">
                <div className="aoction_card">
                  <div className="auc_content mt-2">
                    <h3 className="text-center border-0">Are you looking to sell?</h3>
                  </div>
                  <div className="card_img custom_bg custom customImg customAuctionBanner">
                    <OwlCarousel
                      className="owl-theme"
                      loop
                      margin={10}
                      // nav={true}
                      items={1}
                      autoplay={true}
                      autoplayTimeout={4000}
                      autoplayHoverPause={true}
                      animateIn="fadeIn"
                      animateOut="fadeOut"
                      dots={false}
                    // navText={["<div class='custom-prev'>‹</div>", "<div class='custom-next'>›</div>"]}
                    >
                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img1}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>

                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img2}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>

                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img3}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>
                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img4}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>

                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img5}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>

                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img6}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>

                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img7}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>

                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img8}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>

                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img9}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>

                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img10}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>

                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img11}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>

                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img12}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>
                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img13}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>

                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img14}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>

                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img15}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>

                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img16}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>
                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img17}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>
                      <div className="item">
                        <div className="banner-img">
                          <img
                            src={img18}
                            alt="Slide 1"
                            className="img-fluid"
                          />
                        </div>
                      </div>
                    </OwlCarousel>
                    <div className="auc_content">
                      <p className="m-0" >
                        We buy militaria direct from the public either through our shop or through our website. Please contact us direct on (08) 9276 5113 or fill your details below. For quick contact, email us at:
                      </p>
                      <div className="date_btn">
                        <span><Link style={{ color: 'black' }} to={'mailto:jamey@jbmilitaryantiques.com.au'}>jamey@jbmilitaryantiques.com.au</Link></span>
                        <div className="read_btn">
                          <Link to="/sell-to-us">
                            Read More
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-xl-6">
                <div className="aoction_card">
                  <div className="auc_content mt-2">
                    <h3 className="text-center border-0">2025 Upcoming auctions Information</h3>
                  </div>
                  <div className="card_img custom_bg customImg customAuctionBanner">
                    <OwlCarousel
                      className="owl-theme"
                      loop
                      margin={10}
                      nav={false}
                      items={1}
                      autoplay={true}
                      autoplayTimeout={4000}
                      autoplayHoverPause={true}
                      animateIn="fadeIn"
                      animateOut="fadeOut"
                      dots={false}
                    >
                      <div className="item" >
                        <div className="banner-img">
                          <img
                            src={img19}
                            alt="Slide 1"
                            className="img-fluid customImg"
                          />
                        </div>
                      </div>

                      <div className="item" >
                        <div className="banner-img">
                          <img
                            src={img20}
                            alt="Slide 1"
                            className="img-fluid customImg"
                          />
                        </div>
                      </div>

                      <div className="item" >
                        <div className="banner-img">
                          <img
                            src={img21}
                            alt="Slide 1"
                            className="img-fluid customImg"
                          />
                        </div>
                      </div>

                      <div className="item customImg">
                        <div className="banner-img customImg">
                          <img
                            src={img22}
                            alt="Slide 1"
                            className="img-fluid customImg"
                          />
                        </div>
                      </div>
                    </OwlCarousel>
                    <div className="auc_content">
                      <p className="m-0" >
                        Our next auction for 2025 will take place 8th June and
                        will be a traditional auction, with floor, absentee &
                        phone bidding, with internet bids via Invaluable.com.
                      </p>
                      <div className="date_btn">
                        <span>*8th June</span>
                        <div className="read_btn">
                          <Link to="/upcomingauction">
                            Read More
                          </Link>
                        </div>
                      </div>
                    </div>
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
