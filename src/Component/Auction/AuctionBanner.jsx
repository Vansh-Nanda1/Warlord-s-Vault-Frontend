import React from "react";
import img from "/assets/Banner/auction.webp";

export default function AuctionBanner() {
  return (
    <>
      <div className="inner_banner_sec mb-3">
        <div className="container-fluid">
          <div className="inner-banner position-relative mt-2">
            <img src={img} alt="Banner" />
            <div className="inner-content">
              <h3 className="text-center">Auction</h3>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
