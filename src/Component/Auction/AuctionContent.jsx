import React from "react";
import img from "/assets/auction/aucction.webp"

export default function AuctionContent() {
  return (
    <>
      <section className="auction_wrapper">
        <div className="container">
          <div className="row title text-center mb-3">
            <h3>JB Military Antiques</h3>
            <h4>Auctions</h4>
          </div>
          <div className="row align-items-center">
            <div className="col-lg-6 col-xl-6">
              <div className="img_bx">
                <img src={img} alt="" />
              </div>
            </div>
            <div className="col-lg-6 col-xl-6">
              <div className="auction_content auctionbid-info">
                <p className="custom_p">
                  Our next auction for 2025 will take place on 8th June & will be a traditional auction, with floor, absentee & phone bidding, also with internet bids via <a href="https://www.invaluable.com/">Invaluable.com</a> Please email us to be added to our auction notification list: <a href="mailto:jamey@jbmilitaryantiques.com.au">jamey@jbmilitaryantiques.com.au</a> All lots are guaranteed authentic unless otherwise described and come with a 90-day inspection/return period.
                </p>
                <p>JB Military Antiques auction dates for 2025</p>
                {/* <p className="m-0">*16th March – Traditional floor auction</p> */}
                <p className="m-0">*8th June – Internet only Auction</p>
                <p className="m-0">*21st September – Traditional floor auction</p>
                <p className="m-0">*30th November – internet only auction</p>
                <p className="custom_p">
                  Internet auction bidding is only through <a href="https://www.invaluable.com/">invaluable.com</a> and we cannot take absentee, phone or floor bids from customers. Registrations for internet auctions can be found via the published catalogues.
                </p>
                <p>We can hold auctions for single collections and large spill over vendor requests, so please contact us if you need to sell your items outside of these published dates. Any unannounced special auctions will be advertised with dates & timings when finalised.</p>
              </div>
            </div>
          </div>
          <div className="row py-4 text-center bottom_title">
            <h5>The historically important Napoleonic War K.C.B., Army Gold Cross & Medal to Major-General Sir G.R. Bingham sold for $204,000 in our March 2024 auction</h5>
          </div>
        </div>
      </section>
    </>
  );
}
