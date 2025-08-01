import React from "react";
import img from "/assets/Banner/feedback/return-policy.webp";

function ReturnPolicies() {
  return (
    <>
      <div className="inner_banner_sec">
        <div className="container-fluid">
          <div className="inner-banner position-relative mt-2">
            <img src={img} alt="Banner" />
            <div className="inner-content">
              <h3 className="text-center">Returns Policy</h3>
            </div>
          </div>
        </div>
      </div>
      <div className="container py-4 return-policies">
        <h4 className="text-center mb-4">Returns Policy</h4>

        <div className="row">
          <div className="col-12">
            <p>
              <strong>*</strong> All items listed as original are guaranteed authentic unless otherwise described and come with a 90-day inspection/return period.
            </p>
            <p>
              <strong>*</strong> Purchased antiques such as medals, badges etc that any customer claims as being disingenuous must have written proof by a recognized authority on militaria so that the necessary action can be taken.
            </p>
            <p>
              <strong>*</strong> Any damaged or incorrect shipments must be reported as soon as possible. For damaged shipments, the original box and packaging must be kept so that proof may be provided to us and to Australia Post for the relevant action to be taken. Failure to keep the damaged packaging after the claim will result in the claim being considered defect. Shipping fees will only be refunded if there is an error on Australia Post’s part or as a direct result of our error, so please ensure you have registered with the correct delivery address.
            </p>
            <p>
              <strong>*</strong> We do not offer refunds or returns based on a change of mind or a defect or peculiarity of an item that had already been clearly listed. As stated before, please read the description/view photos carefully. If the item is not as described, please contact us as soon as possible to discuss further.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default ReturnPolicies;
