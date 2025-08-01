import React from 'react'
import img from "/assets/Banner/sold-items.webp";

function ShippingDispatch() {
  return (
    <>
      <div className="inner_banner_sec">
        <div className="container-fluid">
          <div className="inner-banner position-relative mt-2">
            <img src={img} alt="Banner" />
            <div className="inner-content">
              <h3 className="text-center">Shipping & Dispatch</h3>
            </div>
          </div>
        </div>
      </div>
      <div className="container py-4 return-policies">
        <h4 className="text-center mb-4">Shipping & Dispatch</h4>

        <div className="row">
          <div className="col-12">
            <p>
              <strong>*</strong> All items will be sent via registered post domestic and worldwide. Additional costs for this standard service will be added for this service based on publicly available Australia Post rates. Please note, these items are located and will be posted from Australia. If you live outside of this country, please allow for international delivery time for your item to arrive. We ship multiple times throughout the week so be rest assured your item will be sent as soon as possible, once payment has been made.
            </p>
            <p>
              <strong>*</strong> Please note we offer standard and express post which differ in cost. Tracking numbers will be send to the email address provided as well as being uploaded to the PayPal order details page for the relevant order.
            </p>
            <p>
              <strong>*</strong> Due to COVID-19 there are many delays around the globe. We please ask for you patience in waiting for your order to arrive. As stated above, all items will be tracked, allowing us to enquire with Australia Post regarding the progress of your order should any delays become too prolonged. Please contact us if this becomes the case for you.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default ShippingDispatch