
// import React, { useState, useEffect } from "react";
// import OwlCarousel from "react-owl-carousel";
// import "owl.carousel/dist/assets/owl.carousel.css";
// import "owl.carousel/dist/assets/owl.theme.default.css";
// import { allcategories, categoriesslilider } from "../Apis/apiHandlers";
// import { Link } from "react-router-dom";

// export default function Categories() {
//     const [categories, setCategories] = useState([]);
//     const [loading, setLoading] = useState(true);


//     useEffect(() => {
//         const fetchCategories = async () => {
//           setLoading(true);
//           try {
//             const response = await allcategories();
//             console.log("categoriesslilider : ", response.categories
//             )
//             if (Array.isArray(response?.categories
//             )) {
//               setCategories(response.categories
//               );
//             }
//           } catch (error) {
//             console.error("Failed to fetch categories slider data:", error);
//           }
//           setLoading(false);
//         };
    
//         fetchCategories();
//       }, []);

    


//     return (
//         <div className="categoriesslider-section mb-5">
//             <div className="container-fluid">
//                 <div className="categoriesslider-section-tittle mb-4">
//                     <h4>Categories</h4>
//                 </div>
//                 {/* Show Bootstrap Spinner while loading */}
//                 {loading ? (
//                     <div className="col-12 d-flex justify-content-center">
//                         <div
//                             className="spinner-border text-warning border-1"
//                             role="status"
//                         >
//                             <span className="visually-hidden">Loading...</span>
//                         </div>
//                     </div>
//                 ) : categories.length > 0 ? (
//                     <div className="row">
//                         {categories
//                             .filter(
//                                 (category) => (!category.subCategory || category.subCategory.length === 0)
//                               )
//                             .map((category, index) => {
//                                 const categoryName = category?.name || "Unnamed Category";
//                                 const productImage = category?.categoryImage || "/assets/medal/medal2.webp";
//                                 return (
//                                     <div className="col-12 col-md-3 item mb-3" key={index}>
//                                         <Link to={`/productcategorized/${category.id}`} className="text-black">
//                                             <div className="categories-card">
//                                                 <img src={productImage} alt={categoryName} />
//                                                 <h6 className="text-center mt-2">{categoryName}</h6>
//                                             </div>
//                                         </Link>
//                                     </div>
//                                 );
//                             })}
//                     </div>
//                 ) : (
//                     <p className="text-center">No categories available</p>
//                 )}
//             </div>
//         </div>
//     );
// }







import React, { useState, useEffect } from "react";
import { allcategories } from "../Apis/apiHandlers";
import { Link } from "react-router-dom";

export default function Categories() {
    const [categoryList, setCategoryList] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            setLoading(true);
            try {
                const response = await allcategories();
                const all = response?.categories || [];

                // Flatten categories: if it has subCategory, return those instead
                // const flatList = all.flatMap((cat) => {
                //     if (cat.subCategory && cat.subCategory.length > 0) {
                //         return cat.subCategory.map((sub) => ({
                //             id: sub.id,
                //             name: sub.name,
                //             image: sub.categoryImage || "/assets/medal/medal2.webp",
                //             isSubCategory: true,
                //             parentId: cat.id,
                //         }));
                //     } else {
                //         return {
                //             id: cat.id,
                //             name: cat.name,
                //             image: cat.categoryImage || "/assets/medal/medal2.webp",
                //             isSubCategory: false,
                //         };
                //     }
                // });

                const flatList = all.flatMap((cat) => {
                    if (cat.subCategory && cat.subCategory.length > 0) {
                        return cat.subCategory
                            .filter(
                                (sub) =>
                                    !(
                                        cat.id === "67caac9d564f3d23758248ca" &&
                                        sub.id === "67cabb45b975edbe851b78d4"
                                    )
                            )
                            .map((sub) => ({
                                id: sub.id,
                                name: sub.name,
                                image: sub.categoryImage || "/assets/medal/medal2.webp",
                                isSubCategory: true,
                                parentId: cat.id,
                            }));
                    } else {
                        return {
                            id: cat.id,
                            name: cat.name,
                            image: cat.categoryImage || "/assets/medal/medal2.webp",
                            isSubCategory: false,
                        };
                    }
                });
                

                setCategoryList(flatList);
            } catch (error) {
                console.error("Failed to fetch categories:", error);
            }
            setLoading(false);
        };

        fetchCategories();
    }, []);

    return (
        <div className="categoriesslider-section mb-5">
            <div className="container-fluid">
                <div className="categoriesslider-section-tittle mb-4">
                    <h4>Categories</h4>
                </div>

                {loading ? (
                    <div className="col-12 d-flex justify-content-center">
                        <div className="spinner-border text-warning border-1" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                ) : categoryList.length > 0 ? (
                    <div className="row">
                        {categoryList.map((item, index) => (
                            <div className="col-12 col-md-3 item mb-3" key={index}>
                                <Link
                                    to={
                                        item.id === "67efa2d0706ec876a9c6eb96"
                                            ? "/solditems"
                                            : `/productcategorized/${item.id}`
                                    }
                                    state={{ categoryName: item.name }}
                                    className="text-black"
                                >
                                    <div className="categories-card">
                                        <img src={item.image} alt={item.name} />
                                        <h6 className="text-center mt-2">{item.name}</h6>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center">No categories available</p>
                )}
            </div>
        </div>
    );
}

