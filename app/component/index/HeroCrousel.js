"use client";
import React, { useState } from "react";

function HeroCrousel() {
  const [selectedType, setSelectedType] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [showError, setShowError] = useState("");

  const handleRadioChange = (e) => {
    setSelectedType(e.target.value);
  };

  const handleCityChange = (e) => {
    setSelectedCity(e.target.value);
    if (e.target.value) setShowError("");
  };

  // Helper for radio icon
  const RadioIcon = ({ active }) => (
    <span
      style={{
        display: "inline-block",
        width: 18,
        height: 18,
        borderRadius: "50%",
        border: "2px solid #007bff",
        background: active ? "#007bff" : "#fff",
        marginRight: 8,
        verticalAlign: "middle",
        boxSizing: "border-box",
      }}
    >
      {active && (
        <span
          style={{
            display: "block",
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#fff",
            margin: "4px auto",
          }}
        ></span>
      )}
    </span>
  );

  const handleSubmit = (e) => {
    if (!selectedType && !selectedCity) {
      e.preventDefault();
      setShowError("Please select a property type and city before submitting.");
    } else if (!selectedType) {
      e.preventDefault();
      setShowError("Please select a property type before submitting.");
    } else if (!selectedCity) {
      e.preventDefault();
      setShowError("Please select a city before submitting.");
    } else {
      setShowError("");
    }
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12 px-0 position-relative " data-wow-delay="0.2s">
          <video
            src="/images/v4.mp4"
            loop
            muted
            autoPlay
            width="100%"
            height="450px"
            style={{ objectFit: "cover" }}
          >
            {" "}
          </video>
          <div className="bannerbox wow animate__fadeInUp">
            <div className="container h-100">
              <div className="row h-100">
                <div className="col-12 h-100">
                  <div className="my-5">
                    <h1 className="text-white fw-bold display-5">
                      Unlock Your Property’s True Value
                    </h1>
                    <h3 className="text-white">Get an Instant Estimate</h3>
                  </div>
                  <div className="searchbox-container">
                    <form id="search-form">
                      <div className="radio-buttons d-flex gap-3 mb-3">
                        <label
                          htmlFor="sale"
                          className={`btn btn-outline-primary d-flex align-items-center ${
                            selectedType === "Sale" ? "active" : ""
                          }`}
                          style={{
                            cursor: "pointer",
                            fontWeight:
                              selectedType === "Sale" ? "bold" : "normal",
                          }}
                        >
                          <input
                            type="radio"
                            id="sale"
                            name="property-type"
                            value="Sale"
                            checked={selectedType === "Sale"}
                            onChange={handleRadioChange}
                            style={{ display: "none" }}
                          />
                          <RadioIcon active={selectedType === "Sale"} />
                          Sale
                        </label>
                        <label
                          htmlFor="rent"
                          className={`btn btn-outline-primary d-flex align-items-center ${
                            selectedType === "Rent" ? "active" : ""
                          }`}
                          style={{
                            cursor: "pointer",
                            fontWeight:
                              selectedType === "Rent" ? "bold" : "normal",
                          }}
                        >
                          <input
                            type="radio"
                            id="rent"
                            name="property-type"
                            value="Rent"
                            checked={selectedType === "Rent"}
                            onChange={handleRadioChange}
                            style={{ display: "none" }}
                          />
                          <RadioIcon active={selectedType === "Rent"} />
                          Rent
                        </label>
                      </div>
                      <div className="search-input-container">
                        <input
                          type="text"
                          id="address"
                          list="address-list"
                          placeholder="Search property by address"
                          required
                          value={selectedCity}
                          onChange={handleCityChange}
                        />
                        <datalist id="address-list">
                          {/* ...existing code... */}
                          <option value="Sydney, New South Wales" />
                          <option value="Newcastle, New South Wales" />
                          <option value="Wollongong, New South Wales" />
                          <option value="Maitland, New South Wales" />
                          <option value="Wagga Wagga, New South Wales" />
                          <option value="Albury, New South Wales" />
                          <option value="Coffs Harbour, New South Wales" />
                          <option value="Dubbo, New South Wales" />
                          <option value="Melbourne, Victoria" />
                          <option value="Geelong, Victoria" />
                          <option value="Ballarat, Victoria" />
                          <option value="Bendigo, Victoria" />
                          <option value="Shepparton, Victoria" />
                          <option value="Wodonga, Victoria" />
                          <option value="Mildura, Victoria" />
                          <option value="Warrnambool, Victoria" />
                          <option value="Brisbane, Queensland" />
                          <option value="Gold Coast, Queensland" />
                          <option value="Sunshine Coast, Queensland" />
                          <option value="Townsville, Queensland" />
                          <option value="Cairns, Queensland" />
                          <option value="Toowoomba, Queensland" />
                          <option value="Mackay, Queensland" />
                          <option value="Rockhampton, Queensland" />
                          <option value="Adelaide, South Australia" />
                          <option value="Mount Gambier, South Australia" />
                          <option value="Whyalla, South Australia" />
                          <option value="Murray Bridge, South Australia" />
                          <option value="Port Augusta, South Australia" />
                          <option value="Port Pirie, South Australia" />
                          <option value="Victor Harbor, South Australia" />
                          <option value="Port Lincoln, South Australia" />
                          <option value="Perth, Western Australia" />
                          <option value="Bunbury, Western Australia" />
                          <option value="Geraldton, Western Australia" />
                          <option value="Kalgoorlie-Boulder, Western Australia" />
                          <option value="Albany, Western Australia" />
                          <option value="Broome, Western Australia" />
                          <option value="Port Hedland, Western Australia" />
                          <option value="Karratha, Western Australia" />
                          <option value="Hobart, Tasmania" />
                          <option value="Launceston, Tasmania" />
                          <option value="Devonport, Tasmania" />
                          <option value="Burnie, Tasmania" />
                          <option value="Canberra, Australian Capital Territory" />
                          <option value="Darwin, Northern airport" />
                          <option value="Alice Springs, Northern airport" />
                          <option value="Palmerston, Northern airport" />
                          <option value="Katherine, Northern airport" />
                        </datalist>
                        <button
                          type="button"
                          className="btn btn-primary"
                          id="submit-btn"
                          data-bs-toggle={
                            !showError && selectedType && selectedCity
                              ? "modal"
                              : undefined
                          }
                          data-bs-target={
                            !showError && selectedType && selectedCity
                              ? "#QueryForm"
                              : undefined
                          }
                          onClick={(e) => {
                            handleSubmit(e);
                            if (!showError && selectedType && selectedCity) {
                              // Pass values to modal form using custom event
                              const event = new CustomEvent(
                                "prefillQueryForm",
                                {
                                  detail: {
                                    city: selectedCity,
                                    type: selectedType,
                                  },
                                }
                              );
                              window.dispatchEvent(event);
                            }
                          }}
                        >
                          Submit
                        </button>
                      </div>
                      {showError && (
                        <div
                          className="text-danger mt-2"
                          style={{ fontSize: "0.95rem" }}
                        >
                          {showError}
                        </div>
                      )}
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroCrousel;
