import React from 'react'

export const ContactCard = () => {
  return (
    <>
      <div className="row justify-content-center">
        <div className="row mb-0">
          <div className="text_overlap d-flex justify-content-center">
            <h2 className="text-center">Contact For Any Query</h2>
          </div>
        </div>
        <div className=" rounded info_bx row py-5 gy-4 pt-0">
          <div className="col-lg-4 col-xl-4 px-1">
            <div className="text-center mb-4 info_card h-100">
              <div className="info_wrapper mt-2">
                <div className='d-flex align-items-center justify-content-center'>
                  <i class="fas fa-map-marker-alt"></i>
                  <h4 className="m-0 ms-2">Address</h4>
                </div>
                <p className="mb-0 px-2">
                  2/135 Russell St, Morley, Western Australia, 6062
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-xl-4 px-1">
            <div className="text-center mb-4 info_card h-100 px-1">
              <div className="info_wrapper mt-2">
                <div className='d-flex align-items-center justify-content-center'>
                  <i className="fas fa-phone-alt"></i>
                  <h4 className="m-0 ms-2">Mobile</h4>
                </div>
                <p className="mb-0">
                  <a href="tel:0478 639 410">0478 639 410</a><br />
                  <a href="tel:08 9276 5113">Landline : 08 9276 5113</a>
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-xl-4 px-1">
            <div className="text-center info_card h-100">
              <div className="info_wrapper mt-2">
                <div className='d-flex align-items-center justify-content-center'>
                  <i className="fas fa-envelope"></i>
                  <h4 className="m-0 ms-2">Email</h4>
                </div>
                <p className="mb-0">
                  <a href="mailto:jamey@jbmilitaryantiques.com.au">
                    jamey@jbmilitaryantiques.com.au
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
