import React, { useEffect, useState } from "react";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import CategoriesSlider from "./CategoriesSlider";
import CategoriesProducts from "./CategoriesProducts";
import Auction from "./Auction";
import About from "./About";
import Testimonial from "./Testimonial";
import Newsletter from "./Newsletter";
import { Link } from "react-router-dom";
import img1 from "/assets/Banner/webp/honmebanner1.webp";
import img2 from "/assets/Banner/webp/homebanner2.webp";
import img3 from "/assets/Banner/webp/home-banner3.webp";
import img4 from "/assets/Banner/webp/home-banner4.webp";
import img5 from "/assets/Banner/webp/homebanner5.webp";
import img6 from "/assets/Banner/responsive/1.webp";
import img7 from "/assets/Banner/responsive/2.webp";
import img8 from "/assets/Banner/responsive/3.webp";
import img9 from "/assets/Banner/responsive/4.webp";
import img10 from "/assets/Banner/responsive/5.webp";

export default function Banner() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }, [])

  return (
    <>
      <div className="banner-section mt-3">
        <div className="container-fluid">
          {loading ? (
            <div className="col-12 d-flex justify-content-center align-items-center custom_banner_loader_area">
              <div
                className="spinner-border text-warning border-1"
                role="status"
              >
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) :
            <div className="row">
              <div className="col-12 position-relative custom_banner_for_screen">
                <OwlCarousel
                  className="owl-theme mb-2"
                  loop
                  margin={10}
                  nav={false}
                  items={1}
                  autoplay={true}
                  autoplayTimeout={4000}
                  autoplayHoverPause={true}
                  animateIn="fadeIn"
                  animateOut="fadeOut"
                  dots={true}

                >
                  <div className="item">
                    <div className="banner-img img_container_custom">
                      <img
                        src={img1}
                        alt="Slide 1"
                        className="img-fluid banner_img"
                      />
                    </div>
                  </div>

                  <div className="item">
                    <div className="banner-img img_container_custom">
                      <img
                        src={img2}
                        alt="Slide 1"
                        className="img-fluid banner_img"
                      />
                    </div>
                  </div>

                  <div className="item">
                    <div className="banner-img img_container_custom">
                      <img
                        src={img3}
                        alt="Slide 1"
                        className="img-fluid banner_img"
                      />
                    </div>
                  </div>

                  <div className="item">
                    <div className="banner-img img_container_custom">
                      <img
                        src={img4}
                        alt="Slide 1"
                        className="img-fluid banner_img"
                      />
                    </div>
                  </div>

                  <div className="item">
                    <div className="banner-img img_container_custom">
                      <img
                        src={img5}
                        alt="Slide 1"
                        className="img-fluid banner_img"
                      />
                    </div>
                  </div>
                </OwlCarousel>
                <div className="banner-box-1-info z-3 d-flex justify-content-center flex-column custombox p-3 rounded">
                  <h3 className="text-center">
                    WELCOME TO JB MILITARY ANTIQUES</h3>
                  <div className="banner-box-1-btn text-center mt-2">
                    <Link to="/aboutpage">
                      Read more
                    </Link>
                  </div>
                </div>
              </div>

              {/* for mobile responsive screen */}
              <div className="col-12 position-relative custom_banner_for_mobile">
                <OwlCarousel
                  className="owl-theme mb-2"
                  loop
                  margin={10}
                  nav={false}
                  items={1}
                  autoplay={true}
                  autoplayTimeout={4000}
                  autoplayHoverPause={true}
                  animateIn="fadeIn"
                  animateOut="fadeOut"
                >
                  <div className="item">
                    <div className="banner-img img_container_custom">
                      <img
                        src={img6}
                        alt="Slide 1"
                        className="img-fluid banner_img"
                      />
                    </div>
                  </div>

                  <div className="item">
                    <div className="banner-img img_container_custom">
                      <img
                        src={img7}
                        alt="Slide 1"
                        className="img-fluid banner_img"
                      />
                    </div>
                  </div>

                  <div className="item">
                    <div className="banner-img img_container_custom">
                      <img
                        src={img8}
                        alt="Slide 1"
                        className="img-fluid banner_img"
                      />
                    </div>
                  </div>

                  <div className="item">
                    <div className="banner-img img_container_custom">
                      <img
                        src={img9}
                        alt="Slide 1"
                        className="img-fluid banner_img"
                      />
                    </div>
                  </div>

                  <div className="item">
                    <div className="banner-img img_container_custom">
                      <img
                        src={img10}
                        alt="Slide 1"
                        className="img-fluid banner_img"
                      />
                    </div>
                  </div>
                </OwlCarousel>
                <div className="banner-box-1-info z-3 d-flex justify-content-center flex-column">
                  <h3 className="text-center">
                    WELCOME TO JB MILITARY ANTIQUES</h3>
                  <div className="banner-box-1-btn text-center mt-2">
                    <Link to="/aboutpage">
                      Read more <i className="fa-solid fa-arrow-right ms-1"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>}
        </div>
      </div>

      <CategoriesSlider />
      {/* <CategoriesProducts /> */}
      <Auction />
      <About />
      <Testimonial />
      <Newsletter />
    </>
  );
}
