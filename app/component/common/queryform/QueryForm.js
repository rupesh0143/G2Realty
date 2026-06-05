"use client";
import React, { useState, useEffect } from "react";
// import ReCAPTCHA from "react-google-recaptcha";
import toast, { Toaster } from "react-hot-toast";

function QueryForm() {
  // const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    project: "",
    subject: "",
    message: "",
    honeypot: "", // Hidden field for bot detection
    serviceType: "",
    propertyLocation: "",
  });
  const [status, setStatus] = useState("");
  // const [captchaToken, setCaptchaToken] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  useEffect(() => {
    const handler = (e) => {
      if (e.detail) {
        setFormData((prev) => ({
          ...prev,
          serviceType: e.detail.type || "",
          propertyLocation: e.detail.city || "",
        }));
      }
    };
    window.addEventListener("prefillQueryForm", handler);
    return () => window.removeEventListener("prefillQueryForm", handler);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name.trim()) {
      toast.error("Name is required", {
        style: { background: "#dc3545", color: "white" },
      });
      return;
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      toast.error("Valid email is required", {
        style: { background: "#dc3545", color: "white" },
      });
      return;
    }
    if (!formData.message.trim() || formData.message.length < 10) {
      toast.error("Message must be at least 10 characters", {
        style: { background: "#dc3545", color: "white" },
      });
      return;
    }
    if (formData.message.length > 1000) {
      toast.error("Message is too long (max 1000 characters)", {
        style: { background: "#dc3545", color: "white" },
      });
      return;
    }
    // Captcha validation commented out
    // if (!captchaToken) {
    //   toast.error("Please complete the captcha", {
    //     style: { background: "#dc3545", color: "white" },
    //   });
    //   return;
    // }

    setStatus("Sending...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData }), // captchaToken removed
      });

      const result = await response.json();

      if (result.success) {
        toast.success(
          "Message sent successfully! We'll get back to you soon.",
          {
            style: {
              background: "#0066cc",
              color: "white",
            },
          }
        );
        setStatus("");
        setFormData({
          name: "",
          email: "",
          phone: "",
          project: "",
          subject: "",
          message: "",
          honeypot: "",
          serviceType: "",
          propertyLocation: "",
        });
        // setCaptchaToken("");
      } else {
        toast.error(
          result.message || "Failed to send message. Please try again.",
          {
            style: {
              background: "#dc3545",
              color: "white",
            },
          }
        );
        setStatus("");
      }
    } catch (error) {
      toast.error("Error sending message. Please try again later.", {
        style: {
          background: "#dc3545",
          color: "white",
        },
      });
      setStatus("");
    }
  };

  return (
    <>
      <h4 className="text-primary px-3">Send Your Message</h4>

      <form className="container-fluid" onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-lg-12 col-xl-6">
            <div className="form-floating">
              <input
                type="text"
                className="form-control border-1"
                id="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <label htmlFor="name">Your Name</label>
            </div>
          </div>
          <div className="col-lg-12 col-xl-6">
            <div className="form-floating">
              <input
                type="email"
                className="form-control border-1"
                id="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <label htmlFor="email">Your Email</label>
            </div>
          </div>
          <div className="col-lg-12 col-xl-6">
            <div className="form-floating">
              <input
                type="phone"
                className="form-control border-1"
                id="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
              />
              <label htmlFor="phone">Your Phone</label>
            </div>
          </div>
          <div className="col-lg-12 col-xl-6">
            <div className="form-floating">
              <select
                className="form-select border-1"
                id="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="Buy">Buy</option>
                <option value="Sale">Sale</option>
                <option value="Rent">Rent</option>
                <option value="Lease">Lease</option>
              </select>
              <label htmlFor="serviceType">Service Type</label>
            </div>
          </div>
          <div className="col-lg-12 col-xl-6">
            <div className="form-floating">
              <select
                className="form-select border-1"
                 id="project"
                placeholder="Property Type"
                value={formData.project}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="House">House</option>
                <option value="Unit">Unit</option>
                <option value="Land">Land</option>
                <option value="Apartment">Apartment</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Office">Office</option>
              </select>
              <label htmlFor="project">Property Type</label>
            </div>
          </div>
          <div className="col-lg-12 col-xl-6">
            <div className="form-floating">
              <input
                type="text"
                className="form-control border-1"
                id="propertyLocation"
                placeholder="Property Location City"
                value={formData.propertyLocation}
                onChange={handleChange}
                required
              />
              <label htmlFor="propertyLocation">Property Location City</label>
            </div>
          </div>

          <div className="col-12">
            <div className="form-floating">
              <input
                type="text"
                className="form-control border-1"
                id="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
              />
              <label htmlFor="subject">Subject</label>
            </div>
          </div>
          <div className="col-12">
            <div className="form-floating">
              <textarea
                className="form-control border-1"
                placeholder="Leave a message here"
                id="message"
                style={{ height: "120px" }}
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <label htmlFor="message">Message</label>
            </div>
          </div>
          {/* Honeypot field - hidden from users */}
          <input
            type="text"
            id="honeypot"
            value={formData.honeypot}
            onChange={handleChange}
            style={{ display: "none" }}
            tabIndex="-1"
            autoComplete="off"
          />
          {/* Captcha commented out */}
          {/* <div className="col-12 text-center">
            <ReCAPTCHA sitekey={SITE_KEY} onChange={setCaptchaToken} />
          </div> */}
          <div className="col-12">
            <button className="btn btn-primary w-100 py-3" type="submit">
              Send Message
            </button>
          </div>
        </div>
      </form>
      {status && <p className="text-center mt-3">{status}</p>}
      <Toaster position="top-center" />
    </>
  );
}

export default QueryForm;
