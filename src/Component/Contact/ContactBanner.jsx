import React from "react";
import img from "/assets/Banner/feedback/contact.webp";

export default function ContactBanner() {
  return (
    <>
      <div className="inner_banner_sec">
        <div className="container-fluid">
          <div className="inner-banner position-relative mt-2">
            <img src={img} alt="Banner" />
            <div className="inner-content">
              <h3 className="text-center">
                Contact
              </h3>
            </div>
          </div>
        </div>
      </div>
     
    </>
  );
}
