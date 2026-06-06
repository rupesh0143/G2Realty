"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { formatDate, formatDateForInput, getCurrentDate } from "../../lib/dateUtils";

export default function DealsAdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [successTimeout, setSuccessTimeout] = useState(null);
  const [deals, setDeals] = useState([]);
  const [form, setForm] = useState({
    propertyImg: "",
    propertyStatus: "Sale",
    propertyListingDate: getCurrentDate(),
    propertyAmount: "",
    propertyName: "",
    propertyAddress: "",
    reflinkListing: "",
  });
  const [imgPreview, setImgPreview] = useState("");
  const [editId, setEditId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  // Check authentication and fetch deals
  useEffect(() => {
    const checkAuthAndFetchDeals = async () => {
      try {
        // Check authentication
        const authResponse = await fetch("/api/auth/verify");
        if (!authResponse.ok) {
          router.push("/adminlogin");
          return;
        }
        setIsAuthenticated(true);

        // Fetch deals
        const dealsResponse = await fetch("/api/deals");
        const dealsData = await dealsResponse.json();
        if (dealsData.success) {
          setDeals(dealsData.data);
        }
      } catch (error) {
        console.error("Error:", error);
        router.push("/adminlogin");
      } finally {
        setLoading(false);
      }
    };

    checkAuthAndFetchDeals();
  }, [router]);

  if (loading) {
    return (
      <div
        className="container py-5 d-flex justify-content-center align-items-center"
        style={{ minHeight: "50vh" }}
      >
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading deals...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <div>Please login to manage deals.</div>;
  }

  const handleChange = async (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file" && files && files[0]) {
      const file = files[0];

      // Client-side pre-validation
      const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
        "image/gif",
      ];
      const maxSize = 5 * 1024 * 1024; // 5MB

      if (!allowedTypes.includes(file.type)) {
        alert(
          "Invalid file type. Only JPEG, PNG, WebP, and GIF images are allowed.",
        );
        e.target.value = "";
        return;
      }

      if (file.size > maxSize) {
        alert(
          `File size too large. Maximum allowed: ${maxSize / (1024 * 1024)}MB`,
        );
        e.target.value = "";
        return;
      }

      const previewUrl = URL.createObjectURL(file);
      setImgPreview(previewUrl);

      // Upload file to server
      setUploading(true);
      try {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
          credentials: "include",
        });

        const data = await response.json();
        if (data.success) {
          setForm({ ...form, propertyImg: data.data.imagePath });
          setSuccessMsg(
            `Image "${data.data.originalName}" uploaded successfully! 📸`,
          );
          setShowSuccess(true);
          if (successTimeout) clearTimeout(successTimeout);
          const timeout = setTimeout(() => setShowSuccess(false), 3000);
          setSuccessTimeout(timeout);
        } else {
          alert("Security Error: " + data.error);
          setImgPreview("");
          setForm({ ...form, propertyImg: "" });
          e.target.value = "";
        }
      } catch (error) {
        console.error("Upload error:", error);
        alert("Failed to upload image. Please try again.");
        setImgPreview("");
        setForm({ ...form, propertyImg: "" });
        e.target.value = "";
      } finally {
        setUploading(false);
      }
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (editId) {
        // Update existing deal
        const currentDeal = deals.find((d) => d._id === editId);
        const updatePayload = { id: editId, ...form };

        // If no new image uploaded, keep the existing one
        if (!form.propertyImg && currentDeal) {
          updatePayload.propertyImg = currentDeal.propertyImg;
        }

        const response = await fetch("/api/deals", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatePayload),
        });

        const data = await response.json();
        if (data.success) {
          setDeals(
            deals.map((deal) => (deal._id === editId ? data.data : deal)),
          );
          setEditId(null);
          setSuccessMsg(
            "Your deal has been updated successfully! 🎉 All changes are now live.",
          );
        } else {
          alert("Failed to update deal: " + data.error);
          return;
        }
      } else {
        // Create new deal
        const response = await fetch("/api/deals", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        });

        const data = await response.json();
        if (data.success) {
          setDeals([data.data, ...deals]);
          setSuccessMsg(
            "Your new deal has been added! 🚀 You can now see it in the list below.",
          );
        } else {
          alert("Failed to create deal: " + data.error);
          return;
        }
      }

      // Reset form
      setForm({
        propertyImg: "",
        propertyStatus: "Sale",
        propertyListingDate: getCurrentDate(),
        propertyAmount: "",
        propertyName: "",
        propertyAddress: "",
        reflinkListing: "",
      });
      setImgPreview("");
      setShowSuccess(true);

      if (successTimeout) clearTimeout(successTimeout);
      const timeout = setTimeout(() => setShowSuccess(false), 20000);
      setSuccessTimeout(timeout);
    } catch (error) {
      console.error("Submit error:", error);
      alert("An error occurred while saving the deal");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (deal) => {
    setForm({
      propertyImg: deal.propertyImg,
      propertyStatus: deal.propertyStatus,
      propertyListingDate: formatDateForInput(deal.propertyListingDate),
      propertyAmount: deal.propertyAmount,
      propertyName: deal.propertyName,
      propertyAddress: deal.propertyAddress,
      reflinkListing: deal.reflinkListing || "",
    });
    setImgPreview(deal.propertyImg);
    setEditId(deal._id);

    // Clear the file input
    const fileInput = document.querySelector('input[name="propertyImg"]');
    if (fileInput) {
      fileInput.value = "";
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this deal?")) {
      return;
    }

    try {
      const response = await fetch(`/api/deals?id=${id}`, {
        method: "DELETE",
      });

      const data = await response.json();
      if (data.success) {
        setDeals(deals.filter((deal) => deal._id !== id));
        setSuccessMsg("Deal deleted successfully! 🗑️");
        setShowSuccess(true);
        if (successTimeout) clearTimeout(successTimeout);
        const timeout = setTimeout(() => setShowSuccess(false), 5000);
        setSuccessTimeout(timeout);
      } else {
        alert("Failed to delete deal: " + data.error);
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("An error occurred while deleting the deal");
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/adminlogin");
    } catch (error) {
      console.error("Logout error:", error);
      router.push("/adminlogin");
    }
  };

  return (
    <div className="container py-5 border-top">
      {showSuccess && (
        <div
          style={{
            position: "fixed",
            top: 30,
            right: 30,
            zIndex: 9999,
            minWidth: 320,
          }}
        >
          <div
            className="alert alert-success alert-dismissible fade show shadow"
            role="alert"
          >
            <strong>Success!</strong> {successMsg}
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={() => {
                setShowSuccess(false);
                if (successTimeout) clearTimeout(successTimeout);
              }}
              style={{ position: "absolute", top: 0, right: 8 }}
            ></button>
          </div>
        </div>
      )}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Manage Deals</h2>
        <button className="btn btn-outline-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>
      <form onSubmit={handleSubmit} className="mb-5">
        <div className="row g-3">
          <div className="col-md-4 col-12">
            <label className="form-label">Deals Name</label>
            <input
              type="text"
              name="propertyName"
              value={form.propertyName}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="col-md-4 col-12">
            <label className="form-label">Listing Date</label>
            <input
              type="date"
              name="propertyListingDate"
              value={form.propertyListingDate}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-4 col-12">
            <label className="form-label">Status</label>
            <select
              name="propertyStatus"
              value={form.propertyStatus}
              onChange={handleChange}
              className="form-control"
              required
            >
              <option value="Sold">Sold</option>
              <option value="For Sale">For Sale</option>
              <option value="Leased">Leased</option>
              <option value="For Lease">For Lease</option>
            </select>
          </div>
          <div className="col-md-4 col-12">
            <label className="form-label">Address</label>
            <input
              type="text"
              name="propertyAddress"
              value={form.propertyAddress}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-4 col-12">
            <label className="form-label">Price</label>
            <input
              type="text"
              name="propertyAmount"
              value={form.propertyAmount}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="col-md-4 col-12">
            <label className="form-label">Property Listing Link</label>
            <input
              type="url"
              name="reflinkListing"
              value={form.reflinkListing}
              onChange={handleChange}
              className="form-control"
              placeholder="https://example.com/property-listing"
            />
            <small className="form-text text-muted">
              Optional: External URL for this property listing
            </small>
          </div>
          <div className="col-md-4 col-12">
            <label className="form-label">Deal Picture</label>
            <input
              type="file"
              name="propertyImg"
              accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
              onChange={handleChange}
              className="form-control"
              disabled={uploading || saving}
            />
            <small className="form-text text-muted">
              Allowed: JPEG, PNG, WebP, GIF. Max size: 5MB
            </small>
            {uploading && (
              <div className="mt-2">
                <div
                  className="spinner-border spinner-border-sm text-primary"
                  role="status"
                >
                  <span className="visually-hidden">Uploading...</span>
                </div>
                <span className="ms-2">Uploading image...</span>
              </div>
            )}
            {imgPreview && !uploading && (
              <div className="mt-2">
                <Image
                  src={imgPreview}
                  alt="Deal Preview"
                  width={120}
                  height={80}
                  style={{ objectFit: "cover" }}
                />
              </div>
            )}
          </div>
        </div>
        <div className="row mt-3">
          <div className="col-12 text-end">
            <button
              type="submit"
              className="btn btn-primary mt-4 ms-auto"
              disabled={saving || uploading || !form.propertyImg}
            >
              {saving ? (
                <>
                  <div
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                  >
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  {editId ? "Updating..." : "Adding..."}
                </>
              ) : editId ? (
                <>
                  <span className="me-1">&#9998;</span> Update Deal
                </>
              ) : (
                <>
                  <span className="me-1">&#43;</span> Add Deal
                </>
              )}
            </button>
            {editId && (
              <button
                type="button"
                className="btn btn-secondary ms-2 mt-4"
                onClick={() => {
                  setEditId(null);
                  setForm({
                    propertyImg: "",
                    propertyStatus: "Sale",
                    propertyListingDate: getCurrentDate(),
                    propertyAmount: "",
                    propertyName: "",
                    propertyAddress: "",
                    reflinkListing: "",
                  });
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </form>
      <h3>Existing Deals ({deals.length})</h3>
      {deals.length === 0 ? (
        <div className="text-center p-5">
          <p className="text-muted">
            No deals found. Add your first deal above!
          </p>
        </div>
      ) : (
        <div className="row">
          {deals.map((deal) => (
            <div className="col-md-6 mb-4" key={deal._id}>
              <div className="card">
                <Image
                  src={deal.propertyImg}
                  alt={deal.propertyName}
                  width={400}
                  height={250}
                  className="card-img-top"
                  style={{ height: "250px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{deal.propertyName}</h5>
                  <p className="card-text">
                    <strong>Address:</strong> {deal.propertyAddress}
                  </p>
                  <p className="mb-1">
                    <span
                      className={`badge ${
                        deal.propertyStatus === "Sale"
                          ? "bg-success"
                          : deal.propertyStatus === "Rent"
                            ? "bg-primary"
                            : deal.propertyStatus === "Lease"
                              ? "bg-info"
                              : "bg-secondary"
                      }`}
                    >
                      {deal.propertyStatus}
                    </span>
                  </p>
                  <p className="mb-1">
                    <strong>Listed:</strong>{" "}
                    {formatDate(deal.propertyListingDate)}
                  </p>
                  <p className="mb-3">
                    <strong>Price:</strong> {deal.propertyAmount}
                  </p>
                  {deal.reflinkListing && (
                    <p className="mb-3 text-truncate">
                      <strong>Listing Link:</strong>{" "}
                      <a
                        href={deal.reflinkListing}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary"
                        title={deal.reflinkListing}
                      >
                        {deal.reflinkListing}
                      </a>
                    </p>
                  )}
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => handleEdit(deal)}
                    >
                      <span className="me-1">&#9998;</span> Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(deal._id)}
                    >
                      <span className="me-1">🗑️</span> Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
