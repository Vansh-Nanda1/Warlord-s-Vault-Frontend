import React from 'react'
import img from "/assets/Banner/medal_11zon.webp"

const Banner = () => {
    return (
        <>
            <div className="inner_banner_sec">
                <div className="container-fluid">
                    <div className="inner-banner position-relative mt-2">
                        <img src={img} alt="Banner" />
                        <div className="inner-content">
                            <h3 className="text-center customBannerText">Medal Mounting & Research</h3>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Banner