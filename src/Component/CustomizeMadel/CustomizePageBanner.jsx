import React, { useState, useEffect } from "react";
import Select from "react-select";
import { components } from "react-select";
import { createpayemt, customizemedal } from "../../Apis/apiHandlers";
import { addtoCartAPI } from "../../redux/cartSlice";
import { toast, ToastContainer } from "react-toastify";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import img from "/assets/Banner/medal_11zon.webp";

export default function CustomizePageBanner() {
  const [medalQuantity, setMedalQuantity] = useState(1);
  const [ribbonQuantity, setRibbonQuantity] = useState(0);
  const [barQuantity, setBarQuantity] = useState(0);
  const [totalQuantity, totalAllquantity] = useState(0);
  const [totalMedal, totalMedalquantity] = useState(0);
  const [activeOption, setActiveOption] = useState("option1");
  const [includeRibbon, setIncludeRibbon] = useState(false);
  const [selectedMedals, setSelectedMedals] = useState([]);
  const [quantityLabel, setQuantityLabel] = useState("Quantity of Miniature");
  const [selectedRibbons, setSelectedRibbons] = useState([]);
  const [mountingStyle, setMountingStyle] = useState("");
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [medalType, setMedalType] = useState("Miniature");
  const [selectedValues, setSelectedValues] = useState([]); // Stores only values
  const [medalId, setMedalId] = useState({});
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({})
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();


  const validateForm = () => {
    const newErrors = {};

    if (!mountingStyle) {
      newErrors.mountingStyle = "Mounting style is required";
    }

    if (!selectedRibbons) {
      newErrors.selectedRibbons = "Please select a medal.";
    }

    setErrors(newErrors);

    // Returns true if no errors
    return Object.keys(newErrors).length === 0;
  };
  // Automatically update ribbonQuantity to match medalQuantity if Include Ribbon is Yes
  useEffect(() => {
    if (includeRibbon) {
      setRibbonQuantity(medalQuantity);
    }
  }, [medalQuantity, includeRibbon]);

  // Functions for incrementing/decrementing quantities
  const incrementMedal = () =>
    setMedalQuantity((prev) => (prev < 20 ? prev + 1 : 20));
  const decrementMedal = () =>
    setMedalQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const incrementQuan = () =>
    totalAllquantity((prev) => (prev < 20 ? prev + 1 : 20));
  const decrementQuan = () =>
    totalAllquantity((prev) => (prev > 0 ? prev - 1 : 0));

  const incrementRibbon = () =>
    setRibbonQuantity((prev) => (prev < 20 ? prev + 1 : 20));
  const decrementRibbon = () =>
    setRibbonQuantity((prev) => (prev > 0 ? prev - 1 : 0));

  const incrementBar = () =>
    setBarQuantity((prev) => (prev < 20 ? prev + 1 : 20));
  const decrementBar = () =>
    setBarQuantity((prev) => (prev > 0 ? prev - 1 : 0));

  const incrementMedals = () =>
    totalMedalquantity((prev) => (prev < 20 ? prev + 1 : 20));
  const decrementMedals = () =>
    totalMedalquantity((prev) => (prev > 0 ? prev - 1 : 0));
  // Handle input changes
  const handleMedalChange = (e) =>
    setMedalQuantity(Math.min(parseInt(e.target.value, 10) || 0, 20));
  const handleRibbonChange = (e) =>
    setRibbonQuantity(Math.min(parseInt(e.target.value, 10) || 0, 20));
  const AllQuantity = (e) =>
    totalAllquantity(Math.min(parseInt(e.target.value, 10) || 0, 20));

  const AllBarQuantity = (e) =>
    setBarQuantity(Math.min(parseInt(e.target.value, 10) || 0, 20));

  const AllMedalQuantity = (e) =>
    totalMedalquantity(Math.min(parseInt(e.target.value, 10) || 0, 20));

  // condition-button-render

  // Handle radio button change and update quantity label
  const handleOptionChange = (option) => {
    setActiveOption(option);
    switch (option) {
      case "option1":
        setQuantityLabel("Quantity of Miniature");
        break;
      case "option2":
        setQuantityLabel("Quantity of Original");
        break;
      case "option3":
        setQuantityLabel("Quantity of Both");
        break;
      default:
        setQuantityLabel("Quantity");
    }
  };

  const isDisabled = (optionType) => {
    return !(
      activeOption === optionType ||
      (activeOption === "option3" &&
        (optionType === "option1" || optionType === "option2"))
    );
  };

  // Render buttons conditionally based on activeOption
  const renderButton = (label, option) => {
    return activeOption === option ? (
      <div className="col-lg-4 col-xl-4">
        <div className="quantity_main_bx">
          <span>{label}</span>
          <div className="quantity_input">
            <div className="medal_quantity all_quantity form-control d-flex align-items-center">
              <button type="button" onClick={decrementQuan}>
                -
              </button>
              <input
                type="number"
                className="form-control text-center"
                value={totalQuantity}
                onChange={AllQuantity}
                min="0"
                max="20"
              />
              <button type="button" onClick={incrementQuan}>
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    ) : null;
  };

  // Track Include Ribbon radio selection
  const handleIncludeRibbonChange = (value) => {
    setIncludeRibbon(value === "option1");
    if (value === "option2") {
      setRibbonQuantity(0); // Reset ribbon quantity to 0 when "No" is selected
    }
  };

  // Update selected ribbons
  // const handleMultiSelectChange = (selectedOptions) => {
  //   setSelectedRibbons(
  //     selectedOptions ? selectedOptions.map((option) => option.value) : []
  //   );
  // };

  const ribbonOptions = [
    {
      value: "ASM 75+",
      label: "ASM 75+",
      image: "./assets/medal/medal1.webp",
    },
    {
      value: "Aus Active Service Medal 75+",
      label: "Aus Active Service Medal 75+",
      image: "./assets/medal/medal3.webp",
    },
  ];

  const CustomOption = (props) => (
    <components.Option {...props}>
      <img
        src={props.data.image}
        alt={props.data.label}
        style={{
          width: 90,
          height: 90,
          marginRight: 10,
          boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)",
          borderRadius: "8px", // Shadow add kiya gaya
        }}
      />
      {props.data.label}
    </components.Option>
  );

  const RibbonSelect = () => {
    const options = [
      { value: "Balkans", label: "Balkans" },
      { value: "Bougainville", label: "Bougainville" },
      { value: "Cambodia", label: "Cambodia" },
      { value: "CT/SR", label: "CT/SR" },
    ];

    return (
      <Select
        isMulti
        options={options}
        value={options.filter((option) =>
          selectedValues.includes(option.value)
        )} // Maps values back to options
        onChange={(selectedOptions) =>
          setSelectedValues(
            selectedOptions ? selectedOptions.map((opt) => opt.value) : []
          )
        }
        placeholder="Select clasp for ASM 75+"
        closeMenuOnSelect={false}
        className="ribbon-select"
      />
    );
  };

  const Aus = () => {
    const options = [
      { value: "Balkans", label: "Balkans" },
      { value: "Iraq", label: "Iraq" },
      { value: "East Timor", label: "East Timor" },
      { value: "ICAT", label: "ICAT" },
    ];

    return (
      <Select
        isMulti
        options={options}
        value={options.filter((option) =>
          selectedValues.includes(option.value)
        )} // Maps values back to options
        onChange={(selectedOptions) =>
          setSelectedValues(
            selectedOptions ? selectedOptions.map((opt) => opt.value) : []
          )
        }
        placeholder="Select clasp for Aus Active Service Medal"
        closeMenuOnSelect={false}
        className="ribbon-select"
      />
    );
  };


  const handleAddToCart = (medalID) => {
    if (totalQuantity < 1) {
      toast.error("Please select at least 1 quantity.");
      return;
    }

    const payload = {
      products: [
        {
          medalId: medalID,
          quantity: 1,
        },
      ],
    };
    // console.log(addtoCartAPI)
    dispatch(addtoCartAPI(payload));
    // console.log("item added");
    toast.success("Medal added to your cart!");
  };

  const handleProceedToPay = async () => {
    validateForm()
    const orderData = {
      mountingStyle: mountingStyle,
      numberOfMedals: medalQuantity,
      medals: [{ name: selectedRibbons, clasps: selectedValues }],
      includeRibbonBar: includeRibbon,
      medalType: medalType,
      setOfMiniature: totalQuantity,
      setOfMedal: totalMedal,
      ribbonBarSet: barQuantity,
    };
    const token = localStorage.getItem("token")
    try {
      // Send data to API
      const response = await customizemedal(orderData, token);
      // console.log("response handleproceedtopay : ", response);
      // console.log("response.data : ",response.data);
      setMedalId(response.data);
      // Handle API response
      // console.log("API Response of order data : ", response);
      handleAddToCart(response.data._id)
    } catch (err) {
      // console.log(err);
    }
  };




  const handleDirectProceedToPay = async () => {
    validateForm()
    const orderData = {
      mountingStyle: mountingStyle,
      numberOfMedals: medalQuantity,
      medals: [{ name: selectedRibbons, clasps: selectedValues }],
      includeRibbonBar: includeRibbon,
      medalType: medalType,
      setOfMiniature: totalQuantity,
      setOfMedal: totalMedal,
      ribbonBarSet: barQuantity,
    };
    const token = localStorage.getItem("token")
    try {
      setLoading(true);

      // Send data to API
      const response = await customizemedal(orderData, token);

      // Ensure response is valid
      if (response?.data) {
        setData(response.data);
        setLoading(false);

        // Navigate *after* ensuring state update
        navigate("/medalpayemt", { state: response.data });

        // handlePay(response.data._id)
      }
    } catch (err) {
      // console.log(err);
    }
  };

  // useEffect(()=>{
  //   if(data){
  //     
  //   }
  // },[navigate,data])

  return (
    <>
      <div className="inner_banner_sec">
        <div className="container-fluid">
          <div className="inner-banner position-relative mt-2">
            <img src={img} alt="Banner" />
            <div className="inner-content">
              <h3 className="text-center customBannerText">Customize Your Own Set of Medals</h3>
              <h3 className="text-center customBannerText">COMING SOON</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="form_wrapper_bx py-5">
        <div className="container">
          <div className="row pb-4">
            <div className="main_title text-center">
              <h4>Set of Medals</h4>
            </div>
          </div>
          <div className="row">
            <div className="form_bx">
              <div className="row gy-3">

                <div className="col-lg-6 col-xl-6 col-md-6">
                  <select
                    className="form-select"
                    value={mountingStyle}
                    onChange={(e) => setMountingStyle(e.target.value)}
                  >
                    <option value="" disabled>
                      Mounting style
                    </option>
                    <option value="Swing">Swing</option>
                    <option value="Court Mounting">Court Mounting</option>
                  </select>
                  {errors.mountingStyle && (
                    <small className="text-danger">{errors.mountingStyle}</small>
                  )}
                </div>

                <div className="col-lg-6 col-xl-6 col-md-6">
                  <div className="medal_quantity form-control d-flex align-items-center">
                    <span>Number of Medals</span>
                    <button type="button" onClick={decrementMedal}>
                      -
                    </button>
                    <input
                      type="number"
                      className="form-control text-center"
                      value={medalQuantity}
                      onChange={handleMedalChange}
                      min="1"
                      max="20"
                    />
                    <button type="button" onClick={incrementMedal}>
                      +
                    </button>
                    <div className="icon position-relative">
                      <span className="tool_tip">
                        <i className="fas fa-info"></i>
                      </span>
                      <div className="hover_text">
                        <p>Minimum 1, maximum 20</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6 col-xl-6 ">
                  <div className="row">
                    <div className="col-lg-8 col-xl-8">
                      <div className="togle_wrapper">
                        <div className="tool_text">
                          <span>Include Ribbon bar</span>
                        </div>
                        <div className="toggle_bx">
                          <div className="form-check form-check-inline">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="inlineRadioOptions"
                              id="inlineRadio1"
                              value="option1"
                              onChange={() =>
                                handleIncludeRibbonChange("option1")
                              }
                            />
                            <label
                              className="form-check-label"
                              htmlFor="inlineRadio1"
                            >
                              Yes
                            </label>
                          </div>
                          <div className="form-check form-check-inline">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="inlineRadioOptions"
                              id="inlineRadio2"
                              value="option2"
                              onChange={() =>
                                handleIncludeRibbonChange("option2")
                              }
                            />
                            <label
                              className="form-check-label"
                              htmlFor="inlineRadio2"
                            >
                              No
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-4 col-xl-4">
                      <div
                        className="medal_quantity ribbon_bars form-control d-flex align-items-center"
                        id="quantity_fetch"
                        style={{ opacity: ribbonQuantity === 0 ? 0.4 : 1 }}
                      >
                        <input
                          type="number"
                          className="form-control text-center"
                          readOnly
                          value={ribbonQuantity}
                          onChange={handleRibbonChange}
                          min="0"
                          max="20"
                        />
                        <div className="icon position-relative">
                          <span className="tool_tip">
                            <i className="fas fa-info"></i>
                          </span>
                          <div className="hover_text">
                            <p>$10 per ribbon</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-xl-6 col-md-6">
                  <Select
                    options={ribbonOptions}
                    value={ribbonOptions.find((option) => option.value === selectedRibbons)}
                    onChange={(selectedOption) =>
                      setSelectedRibbons(selectedOption ? selectedOption.value : "")
                    }
                    placeholder="Type to search medals..."
                    className="ribbon-select"
                    components={{ Option: CustomOption }}
                  />
                  {errors.selectedRibbons && (
                    <small className="text-danger">{errors.selectedRibbons}</small>
                  )}
                </div>


                {selectedRibbons.includes("ASM 75+") && (
                  <div className="col-lg-6 col-xl-6 col-md-6">
                    <RibbonSelect />
                  </div>
                )}

                {selectedRibbons.includes("Aus Active Service Medal 75+") && (
                  <div className="col-lg-6 col-xl-6 col-md-6">
                    <Aus />
                  </div>
                )}

              </div>
              {/* Option Buttons for Miniature, Original, and Both */}
              <div className="row pt-4 gy-3">
                <div className="col-lg-4 col-xl-4 col-md-6">
                  <div className="togle_btn">
                    <input
                      type="radio"
                      className="btn-check"
                      name="options"
                      id="option1"
                      value="Miniature"
                      autoComplete="off"
                      checked={activeOption === "option1"}
                      onChange={(e) => {
                        handleOptionChange("option1");
                        setMedalType(e.target.value);
                      }}
                    />
                    <label
                      className={`btn btn-secondary ${activeOption === "option1" ? "active" : ""
                        }`}
                      htmlFor="option1"
                    >
                      Miniature
                    </label>
                  </div>
                </div>
                <div className="col-lg-4 col-xl-4 col-md-6">
                  <div className="togle_btn">
                    <input
                      type="radio"
                      className="btn-check"
                      name="options"
                      id="option2"
                      value="Original Medal"
                      autoComplete="off"
                      checked={activeOption === "option2"}
                      onChange={(e) => {
                        handleOptionChange("option2");
                        setMedalType(e.target.value);
                      }}
                    />
                    <label
                      className={`btn btn-secondary ${activeOption === "option2" ? "active" : ""
                        }`}
                      htmlFor="option2"
                    >
                      Original Medal
                    </label>
                  </div>
                </div>
                <div className="col-lg-4 col-xl-4 col-md-6">
                  <div className="togle_btn">
                    <input
                      type="radio"
                      className="btn-check"
                      name="options"
                      id="option3"
                      value="Both"
                      autoComplete="off"
                      checked={activeOption === "option3"}
                      onChange={(e) => {
                        handleOptionChange("option3");
                        setMedalType(e.target.value);
                      }}
                    />
                    <label
                      className={`btn btn-secondary ${activeOption === "option3" ? "active" : ""
                        }`}
                      htmlFor="option3"
                    >
                      Both
                    </label>
                  </div>
                </div>
              </div>

              <div className="row py-4 align-items-center">
                <div className="col-xl-12 col-lg-12">
                  <div className="row gy-4 align-items-center">
                    {/* Show Set of Miniature and/or Medal based on selection */}
                    {/* Set of Miniature */}
                    <div
                      className="col-lg-4 col-xl-4"
                      style={{
                        opacity: isDisabled("option1") ? 0.4 : 1,
                        pointerEvents: isDisabled("option1") ? "none" : "auto",
                      }}
                    >
                      <div className="quantity_main_bx">
                        <span>Set of Miniature</span>
                        <div className="quantity_input">
                          <div className="medal_quantity all_quantity form-control d-flex align-items-center">
                            <button type="button" onClick={decrementQuan}>
                              -
                            </button>
                            <input
                              type="number"
                              className="form-control text-center"
                              value={totalQuantity}
                              onChange={AllQuantity}
                              min="0"
                              max="20"
                            />
                            <button type="button" onClick={incrementQuan}>
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Set of Medal */}
                    <div
                      className="col-lg-4 col-xl-4"
                      style={{
                        opacity: isDisabled("option2") ? 0.4 : 1,
                        pointerEvents: isDisabled("option2") ? "none" : "auto",
                      }}
                    >
                      <div className="quantity_main_bx">
                        <span>Set of Medal</span>
                        <div className="quantity_input">
                          <div className="medal_quantity all_quantity form-control d-flex align-items-center">
                            <button type="button" onClick={decrementMedals}>
                              -
                            </button>
                            <input
                              type="number"
                              className="form-control text-center"
                              value={totalMedal}
                              onChange={AllMedalQuantity}
                              min="0"
                              max="20"
                            />
                            <button type="button" onClick={incrementMedals}>
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-4 col-xl-4">
                      <div
                        className="quantity_main_bx"
                        style={{
                          opacity: ribbonQuantity === 0 ? 0.4 : 1,
                          pointerEvents: ribbonQuantity === 0 ? "none" : "auto",
                        }}
                      >
                        <span>Ribbon bar set:</span>
                        <div className="quantity_input">
                          <div className="medal_quantity all_quantity form-control d-flex align-items-center">
                            <button
                              type="button"
                              onClick={decrementBar}
                              disabled={ribbonQuantity === 0}
                            >
                              -
                            </button>
                            <input
                              type="number"
                              className="form-control text-center"
                              value={barQuantity}
                              onChange={setBarQuantity}
                              min="0"
                              max="20"
                            />
                            <button
                              type="button"
                              onClick={incrementBar}
                              disabled={ribbonQuantity === 0}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <ToastContainer style={{ marginTop: "75px" }} /> */}
      </div>
    </>
  );
}
