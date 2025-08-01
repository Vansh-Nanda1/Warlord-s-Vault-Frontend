import React from "react";

export const ContactMap = () => {
  return (
    <>
      <div className="roundeds">
        <iframe
          className="rounded w-100"
          style={{ height: "450px" }}
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2571.277008259598!2d115.89684137448728!3d-31.90101641984465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a32ba8fc3086fa1%3A0x7c7e6d35dad057dd!2sJB%20Military%20Antiques!5e1!3m2!1sen!2sin!4v1732012061119!5m2!1sen!2sin"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </>
  );
};
