import React from 'react'
import img from "/assets/Medalmounting/auction1.webp"

const MedalMountingContent = () => {
    return (
        <>
            <section className="auction_wrapper">
                <div className="container">
                    <div className="row title text-center my-3">
                        <h3>Medal Mounting & Research</h3>
                    </div>
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-xl-6">
                            <div className="img_bx">
                                <img src={img} alt="" />
                            </div>
                        </div>
                        <div className="col-lg-6 col-xl-6 mt-2">
                            <div className="auction_content">
                                <p >At JB Military Antiques we offer a professional and timely medal mounting service. This service starts from $35 per medal. All you need to do is bring your medals or items in for us to inspect and offer the most appropriate method of mounting and display.</p>
                                <p >We traditionally sew mount our medals, rather than glue them as is common practice today. Cardboard is out in regards to the backing material we use for full-size medals, as over time this will start to bend inwards and will begin to fall apart from the inside.</p>
                                <p >To ensure medals are mounted in the correct way, we have reference guides to ensure that the medals are mounted in the correct order, according to the policy laid out by the Australian Honours and Awards System.</p>

                                <button type="button" className="custom_readmore" data-bs-toggle="modal" data-bs-target="#staticBackdrop">
                                    Read More
                                </button>

                                <div className="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                    <div className="modal-dialog modal-dialog-centered modal-xl">
                                        <div className="modal-content">
                                            <div className="modal-body position-realative">
                                                <button type="button" className="btn-close custom_close_btn" data-bs-dismiss="modal" aria-label="Close"></button>
                                                <p className='mt-5' >At JB Military Antiques we offer a professional and timely medal mounting service. This service starts from $35 per medal. All you need to do is bring your medals or items in for us to inspect and offer the most appropriate method of mounting and display.</p>
                                                <p >We traditionally sew mount our medals, rather than glue them as is common practice today. Cardboard is out in regards to the backing material we use for full-size medals, as over time this will start to bend inwards and will begin to fall apart from the inside.</p>
                                                <p >To ensure medals are mounted in the correct way, we have reference guides to ensure that the medals are mounted in the correct order, according to the policy laid out by the Australian Honours and Awards System.</p>
                                                <p >The default wearing style of medals is court-mounted, meaning the medals and pin back are sewn into a hard backing. On request, we can mount your medals in the traditional swing style.</p>
                                                <p>You will need to come into the shop or contact us with your requirements as we will need to know how many and which type of medals you need mounting. We can also supply replica medals, badges, ribbon bars and other related items to add to your medals for wearing or framing.</p>
                                                <p>Miniature medal replicas can also be supplied and mounted, which is a great way for kids to participate in proudly wearing a set of medals for ANZAC or Remembrance Day.</p>
                                                <p>Please note we do not offer framing services .</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default MedalMountingContent