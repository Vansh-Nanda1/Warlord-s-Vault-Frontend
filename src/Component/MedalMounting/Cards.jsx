import React from 'react'
import img1 from "/assets/Medalmounting/cards/pic1.webp";
import img2 from "/assets/Medalmounting/cards/pic2.webp";
import img3 from "/assets/Medalmounting/cards/pic3.webp";
import img4 from "/assets/Medalmounting/cards/pic4.webp";
import img5 from "/assets/Medalmounting/cards/pic5.webp";
import img6 from "/assets/Medalmounting/cards/pic6.webp";
import img7 from "/assets/Medalmounting/cards/pic7.webp";
import img8 from "/assets/Medalmounting/cards/pic8.webp";
import img9 from "/assets/Medalmounting/cards/pic9.webp";
import img10 from "/assets/Medalmounting/cards/pic10.webp";


const Cards = () => {
    return (
        <>
            <div className="container">
                <div className="row mt-5 pt-3">
                    <div className="col-12 col-md-4 mt-4">
                        <div>
                            <button type="button" class="btn p-0 w-100 h-100" data-bs-toggle="modal" data-bs-target="#staticBackdrop1">
                                <div className='custom_cards h-100 w-100'>
                                    <img src={img1} className='h-100 w-100 object-fit-cover' alt="image" />
                                </div>
                            </button>
                            <div className="modal fade" id="staticBackdrop1" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-body p-2 position-relative">
                                            <button type="button" className="btn-close custom_close_btn" data-bs-dismiss="modal" aria-label="Close"></button>
                                            <img src={img1} className='img-fluid' alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-4 mt-4">
                        <div className='h-100 w-100'>
                            <button type="button" class="btn p-0 w-100 h-100" data-bs-toggle="modal" data-bs-target="#staticBackdrop2">
                                <div className=' custom_cards h-100 w-100'>
                                    <img src={img2} className='h-100 w-100 object-fit-cover' alt="image" />
                                </div>
                            </button>
                            <div className="modal fade" id="staticBackdrop2" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-body p-2 position-relative">
                                            <button type="button" className="btn-close custom_close_btn" data-bs-dismiss="modal" aria-label="Close"></button>
                                            <img src={img2} className='img-fluid' alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-4 mt-4">
                        <div className='h-100 w-100'>
                            <button type="button" class="btn p-0 w-100 h-100" data-bs-toggle="modal" data-bs-target="#staticBackdrop3">
                                <div className=' custom_cards h-100 w-100'>
                                    <img src={img3} className='h-100 w-100 object-fit-cover' alt="image" />
                                </div>
                            </button>
                            <div className="modal fade" id="staticBackdrop3" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-body p-2 position-relative">
                                            <button type="button" className="btn-close custom_close_btn" data-bs-dismiss="modal" aria-label="Close"></button>
                                            <img src={img3} className='img-fluid' alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-4 mt-4">
                        <div className='h-100 w-100'>
                            <button type="button" class="btn p-0 w-100 h-100" data-bs-toggle="modal" data-bs-target="#staticBackdrop4">
                                <div className=' custom_cards h-100 w-100'>
                                    <img src={img4} className='h-100 w-100 object-fit-cover' alt="image" />
                                </div>
                            </button>
                            <div className="modal fade" id="staticBackdrop4" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-body p-2 position-relative">
                                            <button type="button" className="btn-close custom_close_btn" data-bs-dismiss="modal" aria-label="Close"></button>
                                            <img src={img4} className='img-fluid' alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-4 mt-4">
                        <div className='h-100 w-100'>
                            <button type="button" class="btn p-0 w-100 h-100" data-bs-toggle="modal" data-bs-target="#staticBackdrop5">
                                <div className=' custom_cards h-100 w-100'>
                                    <img src={img5} className='h-100 w-100 object-fit-cover' alt="image" />
                                </div>
                            </button>
                            <div className="modal fade" id="staticBackdrop5" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-body p-2 position-relative">
                                            <button type="button" className="btn-close custom_close_btn" data-bs-dismiss="modal" aria-label="Close"></button>
                                            <img src={img5} className='img-fluid' alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-4 mt-4">
                        <div className='h-100 w-100'>
                            <button type="button" class="btn p-0 w-100 h-100" data-bs-toggle="modal" data-bs-target="#staticBackdrop6">
                                <div className=' custom_cards h-100 w-100'>
                                    <img src={img6} className='h-100 w-100 object-fit-cover' alt="image" />
                                </div>
                            </button>
                            <div className="modal fade" id="staticBackdrop6" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-body p-2 position-relative">
                                            <button type="button" className="btn-close custom_close_btn" data-bs-dismiss="modal" aria-label="Close"></button>
                                            <img src={img6} className='img-fluid' alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-4 mt-4">
                        <div className='h-100 w-100'>
                            <button type="button" class="btn p-0 w-100 h-100" data-bs-toggle="modal" data-bs-target="#staticBackdrop7">
                                <div className=' custom_cards h-100 w-100'>
                                    <img src={img7} className='h-100 w-100 object-fit-cover' alt="image" />
                                </div>
                            </button>
                            <div className="modal fade" id="staticBackdrop7" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-body p-2 position-relative">
                                            <button type="button" className="btn-close custom_close_btn" data-bs-dismiss="modal" aria-label="Close"></button>
                                            <img src={img7} className='img-fluid' alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-4 mt-4">
                        <div className='h-100 w-100'>
                            <button type="button" class="btn p-0 w-100 h-100" data-bs-toggle="modal" data-bs-target="#staticBackdrop8">
                                <div className=' custom_cards h-100 w-100'>
                                    <img src={img8} className='h-100 w-100 object-fit-cover' alt="image" />
                                </div>
                            </button>
                            <div className="modal fade" id="staticBackdrop8" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-body p-2 position-relative">
                                            <button type="button" className="btn-close custom_close_btn" data-bs-dismiss="modal" aria-label="Close"></button>
                                            <img src={img8} className='img-fluid' alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-4 mt-4">
                        <div className='h-100 w-100'>
                            <button type="button" class="btn p-0 w-100 h-100" data-bs-toggle="modal" data-bs-target="#staticBackdrop9">
                                <div className=' custom_cards h-100 w-100'>
                                    <img src={img9} className='h-100 w-100 object-fit-cover' alt="image" />
                                </div>
                            </button>
                            <div className="modal fade" id="staticBackdrop9" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-body p-2 position-relative">
                                            <button type="button" className="btn-close custom_close_btn" data-bs-dismiss="modal" aria-label="Close"></button>
                                            <img src={img9} className='img-fluid' alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-4 mt-4">
                        <div className='h-100 w-100'>
                            <button type="button" class="btn p-0 w-100 h-100" data-bs-toggle="modal" data-bs-target="#staticBackdrop10">
                                <div className=' custom_cards h-100 w-100'>
                                    <img src={img10} className='h-100 w-100 object-fit-cover' alt="image" />
                                </div>
                            </button>
                            <div className="modal fade" id="staticBackdrop10" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">
                                        <div className="modal-body p-2 position-relative">
                                            <button type="button" className="btn-close custom_close_btn" data-bs-dismiss="modal" aria-label="Close"></button>
                                            <img src={img10} className='img-fluid' alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Cards