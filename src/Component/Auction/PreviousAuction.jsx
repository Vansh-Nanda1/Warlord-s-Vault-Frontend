
import React, { useEffect, useState, useRef, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { getpastauctions } from "../../Apis/apiHandlers";
import img from "/assets/auction/auction4.png";


export default function PreviousAuction() {

  const [pastAuction, setPastAuction] = useState([]);

  const autoplay = useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false, stopOnMouseEnter: false })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      skipSnaps: false,
    },
    [autoplay.current]
  );

  const debounce = (func, delay = 100) => {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), delay);
    };
  };


  const scrollPrev = useCallback(debounce(() => emblaApi && emblaApi.scrollPrev(), 100), [emblaApi]);
  const scrollNext = useCallback(debounce(() => emblaApi && emblaApi.scrollNext(), 100), [emblaApi]);


  // const responsive = {
  //   superLargeDesktop: { breakpoint: { max: 4000, min: 1000 }, items: 4 },
  //   desktop: { breakpoint: { max: 1000, min: 768 }, items: 4 },
  //   tablet: { breakpoint: { max: 768, min: 480 }, items: 3 },
  //   mobile: { breakpoint: { max: 480, min: 0 }, items: 1 },
  // };

  const pastAuctions = async () => {
    const token = localStorage.getItem("token")
    try {
      console.log("Fetching past auctions...");
      const response = await getpastauctions(token);
      setPastAuction(response.data.auctions);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    pastAuctions();
  }, []);



  return (
    <div className="previous_auction_wrapper mt-5">
      <div className="container">
        <div className="row py-3">
          <div className="upcomingauctions-section-tittle">
            {/* <p className="text-center mb-0"></p> */}
            <h2 className="text-center mt-2">Previous Auctions</h2>
          </div>
        </div>

        <div className="row">

          <div className="embla-wrapper">
            <button className="embla-arrow left customEmblaArrow" onClick={scrollPrev}>
              ◀
            </button>

            <div className="embla" ref={emblaRef}>
              <div className="embla__container">
                {pastAuction?.map((auction) => (
                  <div className="embla__slide" key={auction.auctionNumber}>
                    <div className="item">
                      <a href={auction.catalogueUrl}>
                        <div className="previou_auction_card text-center">
                          <span>
                            <img src={img} alt="img" />
                          </span>
                          <div className="auction_content">
                            <p className="m-0">{auction.auctionNumber}</p>
                            <div className="aution_inner">{auction.date}</div>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <button className="embla-arrow right customEmblaArrow" onClick={scrollNext}>
                ▶
              </button>
            </div>
          </div>

          {/* <Carousel
            ref={carouselRef}
            responsive={responsive}
            autoPlay={true}
            infinite={true}
            swipeable={true}
            draggable={true}
            containerClass="carousel-container"
            itemClass="carousel-item-padding"
          >
            {pastAuction?.map((auction) => (
              <div className="item" key={auction.auctionNumber}>
                <a href={auction.catalogueUrl}>
                  <div className="previou_auction_card text-center">
                    <span>
                      <img
                        src={img}
                        alt={`img`}
                      />
                    </span>
                    <div className="auction_content">
                      <p className="m-0">{auction.auctionNumber}</p>
                      <div className="aution_inner">{auction.date}</div>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </Carousel> */}
        </div>
      </div>
    </div >
  );
}

