"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ReCAPTCHA from "react-google-recaptcha";

const SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ;

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSuccess, setForgotSuccess] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [forgotCaptchaToken, setForgotCaptchaToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  // Check if already authenticated
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/verify');
        if (response.ok) {
          router.push('/dealsadmin');
        }
      } catch (error) {
        // Not authenticated, stay on login page
      }
    };
    checkAuth();
  }, [router]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!captchaToken) {
      setError("Please complete the captcha before submitting.");
      return;
    }
    
    setLoading(true);
    setError("");
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        router.push('/dealsadmin');
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (error) {
      setError('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = async (e) => {
    e.preventDefault();
    if (!forgotCaptchaToken) {
      alert("Please complete the captcha before submitting.");
      return;
    }
    
    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: forgotEmail }),
      });
      
      const data = await response.json();
      setForgotSuccess(true);
      setTimeout(() => {
        setShowForgot(false);
        setForgotSuccess(false);
        setForgotEmail("");
        setForgotCaptchaToken("");
      }, 10000);
    } catch (error) {
      setForgotSuccess(true); // Show success even on error for security
      setTimeout(() => {
        setShowForgot(false);
        setForgotSuccess(false);
        setForgotEmail("");
        setForgotCaptchaToken("");
      }, 10000);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100">
      <div className="card p-4 shadow" style={{ maxWidth: 400, width: "100%" }}>
        <h2 className="mb-4 text-center">Admin Login</h2>
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          <div className="mb-3 text-center">
            <ReCAPTCHA 
              sitekey={SITE_KEY} 
              onChange={setCaptchaToken}
            />
          </div>
          <button 
            type="submit" 
            className="btn btn-primary w-100 mb-2"
            disabled={loading || !captchaToken}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
          <div className="text-center">
            <button
              type="button"
              className="btn btn-link"
              onClick={() => setShowForgot(true)}
            >
              Forgot Password?
            </button>
          </div>
        </form>
      </div>
      {showForgot && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.3)" }}
          tabIndex={-1}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Forgot Password</h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => {
                    setShowForgot(false);
                    setForgotSuccess(false);
                    setForgotEmail("");
                  }}
                ></button>
              </div>
              <form onSubmit={handleForgot}>
                <div className="modal-body">
                  {forgotSuccess ? (
                    <div className="alert alert-success">
                      If this email exists, a password has been sent to your email!
                    </div>
                  ) : (
                    <>
                      <label className="form-label">
                        Enter your email address
                      </label>
                      <input
                        type="email"
                        className="form-control mb-3"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        required
                      />
                      <div className="text-center">
                        <ReCAPTCHA 
                          sitekey={SITE_KEY} 
                          onChange={setForgotCaptchaToken}
                        />
                      </div>
                    </>
                  )}
                </div>

                <div className="modal-footer">
                  {!forgotSuccess && (
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={!forgotCaptchaToken}
                    >
                      Send Password
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setShowForgot(false);
                      setForgotSuccess(false);
                      setForgotEmail("");
                    }}
                  >
                    Close
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
