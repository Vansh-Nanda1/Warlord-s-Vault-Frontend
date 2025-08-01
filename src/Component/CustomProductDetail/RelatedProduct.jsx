
import { useCallback, useEffect, useRef, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Link, useParams } from "react-router-dom";
import { getSpecificProduct } from "../../Apis/apiHandlers";
import img from "/assets/medal/wallet.webp";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";

export default function RelatedProduct() {
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true); // Loader state
  const { id } = useParams();


  useEffect(() => {
    const fetchProduct = async () => {
      try {
        console.log("Fetching related products...");
        setLoading(true); // Show loader
        const response = await getSpecificProduct(id);
        console.log("Related Products: ", response.relatedProducts);
        setRelatedProducts(response.relatedProducts);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false); // Hide loader
      }
    };

    fetchProduct();
  }, [id]);

  // const responsive = {
  //   superLargeDesktop: { breakpoint: { max: 4000, min: 1000 }, items: 4 },
  //   desktop: { breakpoint: { max: 1000, min: 768 }, items: 3 },
  //   tablet: { breakpoint: { max: 768, min: 480 }, items: 2 },
  //   mobile: { breakpoint: { max: 480, min: 0 }, items: 1 },
  // };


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

  return (
    <div className="categoriesslider-section mb-5">
      <div className="container">
        <div className="categoriesslider-section-tittle mb-4">
          <h4>You may also like</h4>
        </div>

        {/* Show Loader When Data is Fetching */}
        {loading ? (
          <div className="col-12 d-flex justify-content-center">
            <div
              className="spinner-border text-warning border-1"
              role="status"
            >
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : relatedProducts.length > 0 ? (
          <div className="embla-wrapper">
            <button className="embla-arrow left customEmblaArrow" onClick={scrollPrev}>
              ◀
            </button>

            <div className="embla" ref={emblaRef}>
              <div className="embla__container">
                {relatedProducts.map((relatedproduct, index) => (
                  <div className="embla__slide" style={{ width: '120px' }} key={index}>
                    <div className="item">
                      <Link
                        to={`/productdetails/${relatedproduct._id}`}
                        className="text-decoration-none">
                        <div className="categories-card">
                          <img
                            src={
                              relatedproduct.images?.[0]?.location ||
                              img
                            }
                            alt={relatedproduct.name}
                          />

                          <h6 className="text-center mt-2 text-black">
                            {relatedproduct.name}
                          </h6>
                        </div>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              <button className="embla-arrow right customEmblaArrow" onClick={scrollNext}>
                ▶
              </button>
            </div>
          </div>
          // <Carousel
          //   responsive={responsive}
          //   autoPlay={true}
          //   infinite={true}
          //   swipeable={true}
          //   draggable={true}
          //   arrows={true}
          //   containerClass="carousel-container"
          //   itemClass="carousel-item-padding"
          // >
          //   {relatedProducts.map((relatedproduct, index) => (
          //     <div key={index} className="item">
          //       <Link
          //         to={`/customdetailedpage/${relatedproduct._id}`}
          //         className="text-decoration-none"
          //       >
          //         <div className="categories-card">
          //           <img
          //             src={
          //               relatedproduct.images?.[0]?.location ||
          //               img
          //             }
          //             alt={relatedproduct.name}
          //           />
          //           <h6 className="text-center mt-2 text-black">
          //             {relatedproduct.name}
          //           </h6>
          //         </div>
          //       </Link>
          //     </div>
          //   ))}
          // </Carousel>
        ) : (
          <p className="text-center">No related products found.</p>
        )}
      </div>
    </div>
  );
}
