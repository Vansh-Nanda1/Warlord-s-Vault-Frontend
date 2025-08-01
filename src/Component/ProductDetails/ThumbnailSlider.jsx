import React, { useEffect, useState } from "react";
import ProductDetailsContent from "./ProductDetailsContent";
import { getSpecificProduct } from "../../Apis/apiHandlers";
import { useParams } from "react-router-dom";

export default function ThumbnailSlider() {
  const { id } = useParams(); // Get product ID from URL
  const [specificProductImg, setSpecificProductImg] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await getSpecificProduct(id);
        if (response?.product?.images) {
          setSpecificProductImg(response.product.images);
        }
        // console.log("response images: ", response?.product?.images);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [id]);

  const handleExpandClick = () => {
    Fancybox.show(
      specificProductImg.map((image) => ({ src: image.location, type: "image" })),
      {
        groupAll: false, // Only show selected images in the gallery
      }
    );
  };

  return (
    <section className="product_slider">
      <div className="container">
        <div className="row">
          <div className="col-lg-5 col-xl-5">
            {/* Main Carousel */}
            <div id="carousel" className="carousel slide" data-bs-interval="3000" data-bs-ride="carousel">
              <div className="carousel-inner">
                {specificProductImg.map((image, index) => (
                  <div key={image._id} className={`carousel-item ${index === 0 ? "active" : ""}`}>
                    <img src={image.location} className="d-block w-100" alt={`Slide ${index + 1}`} />
                  </div>
                ))}
                <div className="gallery_bx">
                  <a onClick={handleExpandClick} className="expand-link" style={{ cursor: "pointer" }}>
                    <i className="fas fa-search-plus"></i> Click to expand
                  </a>
                </div>
              </div>
            </div>

            {/* Thumbnail Carousel - Render only if there are extra images */}
            {specificProductImg.length > 1 && (
              <div className="clearfix mt-3">
                <div id="thumbcarousel" className="carousel slide" data-bs-interval="12000" data-bs-ride="carousel">
                  <div className="carousel-inner">
                    <div className="carousel-item active">
                      <div className="d-flex justify-content-evenly">
                        {specificProductImg.slice(1, 4).map((image, index) => (
                          <div
                            key={image._id}
                            data-bs-target="#carousel"
                            data-bs-slide-to={index + 1} // +1 to match carousel items correctly
                            className="thumb"
                          >
                            <img src={image.location} className="img-thumbnail" alt={`Thumbnail ${index + 2}`} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button className="carousel-control-prev" type="button" data-bs-target="#thumbcarousel" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true">
                      <i className="fas fa-long-arrow-alt-left"></i>
                    </span>
                    <span className="visually-hidden">Previous</span>
                  </button>

                  <button className="carousel-control-next" type="button" data-bs-target="#thumbcarousel" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true">
                      <i className="fas fa-long-arrow-alt-right"></i>
                    </span>
                    <span className="visually-hidden">Next</span>
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Product Details */}
          <div className="col-lg-7 col-xl-7">
            <ProductDetailsContent />
          </div>
        </div>

        {/* Static Product Info */}
      </div>
    </section>
  );
}
