"use client";
import React, { useState, useEffect } from "react";
import Deals from "../component/deals/Deals";
import PageHeader from "../component/pageheaders/PageHeader";
import QueryBtn from "../component/common/qeurybtn/QueryBtn";
import WOWProvider from "../component/common/wow-provider";

function Page() {
  const [dealsData, setDealsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("All");

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch('/api/deals');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success && Array.isArray(result.data)) {
          setDealsData(result.data);
        } else {
          console.error('Invalid response format:', result);
          setError('Invalid data format received');
        }
      } catch (err) {
        console.error('Error fetching deals:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDeals();
  }, []);

  // Filter deals based on active tab
  const filteredDeals = activeTab === "All" 
    ? dealsData 
    : dealsData.filter(deal => deal.propertyStatus === activeTab);

  // Count deals for each category
  const getDealCount = (status) => {
    if (status === "All") return dealsData.length;
    return dealsData.filter(deal => deal.propertyStatus === status).length;
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  return (
    <WOWProvider>
      <PageHeader
        title="Property Deals"
        subtitle="Explore Our Best Property Deals"
        breadcrumb={["Home", "Property Deals"]}
      />
      <div className="container-fluid blog py-5 bg-light">
        <div className="container pb-4">
          <div
            className="text-center mx-auto pb-5 wow animate__fadeInUp"
            data-wow-delay="0.2s"
            style={{ maxWidth: "800px" }}
          >
            <h4 className="text-primary">Our Property Portfolio</h4>
            {/* <h1 className="display-4 mb-4">Properties Sold & Rented</h1> */}
            <p className="mb-0">
              Explore our growing portfolio of successful property transactions.
              Whether it is buying dream homes, selling investments, or securing
              rental deals, our expert team has delivered results across every
              category.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="row justify-content-center mb-5">
            <div className="col-lg-8">
              <div
                className="nav nav-pills justify-content-center"
                id="v-pills-tab"
                role="tablist"
              >
                {["All", "For Sale", "For Lease", "Sold", "Leased"].map(
                  (tab) => (
                    <button
                      key={tab}
                      className={`nav-link mx-2 mb-2 ${activeTab === tab ? "active" : ""}`}
                      style={{
                        borderRadius: "25px",
                        padding: "10px 20px",
                        border: "2px solid #0d6efd",
                        backgroundColor:
                          activeTab === tab ? "#0d6efd" : "transparent",
                        color: activeTab === tab ? "white" : "#0d6efd",
                        transition: "all 0.3s ease",
                        cursor: "pointer",
                      }}
                      onClick={() => handleTabClick(tab)}
                    >
                      {tab} ({getDealCount(tab)})
                    </button>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Content */}
          {loading ? (
            <div className="row g-4">
              <div className="text-center p-4">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading deals...</p>
              </div>
            </div>
          ) : error ? (
            <div className="row g-4">
              <div className="text-center p-4">
                <div className="alert alert-danger">
                  <strong>Error:</strong> {error}
                </div>
              </div>
            </div>
          ) : filteredDeals.length === 0 ? (
            <div className="row g-4">
              <div className="text-center p-4">
                <p>No properties found for {activeTab}.</p>
              </div>
            </div>
          ) : (
            <div className="row g-4">
              {filteredDeals.map((deal, index) => (
                <div key={index} className="col-lg-4 col-md-6">
                  <Deals
                    propertyImg={deal.propertyImg}
                    propertyStatus={deal.propertyStatus}
                    propertyName={deal.propertyName}
                    propertyListingDate={deal.propertyListingDate}
                    propertyAmount={deal.propertyAmount}
                    propertyAddress={deal.propertyAddress}
                    reflinkListing={deal.reflinkListing || "#"}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="mt-3">
        <QueryBtn />
      </div>
    </WOWProvider>
  );
}

export default Page;
