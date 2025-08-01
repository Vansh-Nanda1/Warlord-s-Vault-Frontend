import React from "react";
import bannerImg from '/assets/Banner/feedback/aboutbanner.webp';

export default function AboutBanner() {
  return (
    <>
      <div className="inner_banner_sec">
        <div className="container-fluid">
          <div className="inner-banner position-relative mt-2">
            <img src={bannerImg} alt="Banner" />
            <div className="inner-content">
              <h3 className="text-center">
                About
              </h3>
            </div>
          </div>
        </div>
      </div>
     
    </>
  );
}
