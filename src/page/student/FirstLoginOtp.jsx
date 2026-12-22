import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import logo from "../../assets/eBenchCampu.png";
import toast from "react-hot-toast";
import { useRequestFirstLoginOtpMutation } from "../../redux/services/studentApi";

export default function FirstLoginOtp() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [canResend, setCanResend] = useState(false);
  const [countdown, setCountdown] = useState(60);
  
  const [requestOtp] = useRequestFirstLoginOtpMutation();
  const email = localStorage.getItem("first_login_email") || "";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await requestOtp(data).unwrap();
      toast.success("OTP sent to your email");
      navigate("/student/first-login/setup-password");
    } catch (err) {
      toast.error(err?.data?.detail || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;
    setLoading(true);
    try {
      await requestOtp({ email }).unwrap();
      toast.success("OTP resent to your email");
      setCanResend(false);
      setCountdown(60);
      // Start countdown
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err) {
      toast.error(err?.data?.detail || "Failed to resend OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      <div
        style={{
          flex: 1,
          background: "linear-gradient(135deg, #F0F7FF, #EBF4FD)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "clamp(16px, 3vw, 40px) clamp(10px, 2vw, 20px)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 480,
            width: "100%",
            borderRadius: "clamp(16px, 3vw, 24px)",
            overflow: "hidden",
            boxShadow: "0 32px 80px rgba(43,127,255,0.15)",
          }}
        >
          {/* Left Panel */}
          <div
            style={{
              background: "linear-gradient(180deg, #0F2744, #1A3F6E)",
              padding: "clamp(24px, 4vw, 48px) clamp(20px, 3.5vw, 40px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div className="cursor-pointer" onClick={() => navigate('/')} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <img src={logo} alt="eBench Logo" style={{ width: "clamp(80px, 12vw, 110px)", objectFit: "contain" }} />
            </div>

            <div style={{ marginTop: "clamp(20px, 4vw, 40px)" }}>
              <h2
                style={{
                  fontSize: "clamp(20px, 3vw, 28px)",
                  fontWeight: 800,
                  color: "white",
                  marginBottom: "clamp(8px, 1.5vw, 12px)",
                  letterSpacing: "-0.5px",
                  lineHeight: 1.25,
                }}
              >
                First Login
              </h2>
              <p
                style={{
                  fontSize: "clamp(13px, 1.6vw, 15px)",
                  color: "#94B8D8",
                  lineHeight: 1.75,
                  marginBottom: "clamp(16px, 3vw, 32px)",
                }}
              >
                Verify your email to complete your account setup and set your password.
              </p>
            </div>

            <div style={{ fontSize: "clamp(10px, 1.2vw, 12px)", color: "#6B84A0", marginTop: "clamp(16px, 3vw, 24px)" }}>© 2026 eBench</div>
          </div>

          {/* Right Panel */}
          <div
            style={{
              background: "white",
              padding: "clamp(24px, 4vw, 48px) clamp(20px, 3.5vw, 40px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <h1
              style={{
                fontSize: "clamp(20px, 3vw, 24px)",
                fontWeight: 800,
                color: "#0F2744",
                marginBottom: 6,
                letterSpacing: "-0.4px",
              }}
            >
              Request OTP
            </h1>
            <p style={{ fontSize: "clamp(12px, 1.6vw, 14px)", color: "#6B84A0", marginBottom: "clamp(18px, 3vw, 28px)" }}>
              We'll send a verification code to your email address
            </p>

            <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", gap: 0 }} noValidate>
              <div style={{ marginBottom: "clamp(14px, 2.5vw, 18px)" }}>
                <label
                  htmlFor="email"
                  style={{
                    fontSize: "clamp(12px, 1.5vw, 13px)",
                    fontWeight: 600,
                    color: "#3A5068",
                    display: "block",
                    marginBottom: 7,
                  }}
                >
                  Email Address
                </label>
                <div style={{ position: "relative" }}>
                  <span
                    style={{
                      position: "absolute",
                      left: 14,
                      top: "50%",
                      transform: "translateY(-50%)",
                      pointerEvents: "none",
                    }}
                  >
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="#6B84A0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    disabled
                    value={email}
                    style={{
                      ...inputStyle,
                      borderColor: "#E2EDF8",
                      backgroundColor: "#F8FAFC",
                      cursor: "not-allowed",
                    }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: "100%",
                  padding: "clamp(11px, 2vw, 14px) 0",
                  background: loading
                    ? "linear-gradient(135deg, #93C5FD, #7DD3FC)"
                    : "linear-gradient(135deg, #2B7FFF, #0FA8E0)",
                  border: "none",
                  cursor: loading ? "not-allowed" : "pointer",
                  color: "white",
                  fontSize: "clamp(13px, 1.8vw, 15px)",
                  fontWeight: 700,
                  borderRadius: 12,
                  boxShadow: loading ? "none" : "0 6px 24px rgba(43,127,255,0.4)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  fontFamily: "inherit",
                  marginBottom: "clamp(12px, 2.5vw, 18px)",
                }}
              >
                {loading ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ animation: "spin 1s linear infinite" }}>
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity="0.25" />
                      <path fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                    </svg>
                    Sending OTP...
                  </>
                ) : (
                  "Send OTP"
                )}
              </button>

              {canResend ? (
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={loading}
                  style={{
                    width: "100%",
                    padding: "clamp(11px, 2vw, 14px) 0",
                    background: "white",
                    border: "1.5px solid #D9E9F8",
                    cursor: loading ? "not-allowed" : "pointer",
                    color: "#2B7FFF",
                    fontSize: "clamp(13px, 1.8vw, 15px)",
                    fontWeight: 600,
                    borderRadius: 12,
                    transition: "all 0.2s",
                    fontFamily: "inherit",
                  }}
                >
                  Resend OTP
                </button>
              ) : (
                <p style={{ textAlign: "center", fontSize: "clamp(12px, 1.5vw, 13px)", color: "#6B84A0" }}>
                  Resend available in {countdown} seconds
                </p>
              )}
            </form>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
      `}</style>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px 16px 12px 40px",
  borderRadius: 12,
  border: "1.5px solid #D9E9F8",
  fontSize: "clamp(13px, 1.8vw, 15px)",
  color: "#0F2744",
  outline: "none",
  boxSizing: "border-box",
  background: "#FAFCFF",
  fontFamily: "inherit",
  transition: "border-color 0.2s, box-shadow 0.2s",
};
