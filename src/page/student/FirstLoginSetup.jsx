import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import logo from "../../assets/eBenchCampu.png";
import toast from "react-hot-toast";
import { useCompleteFirstLoginMutation } from "../../redux/services/studentApi";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../redux/Slices/AuthSlice";

export default function FirstLoginSetup() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [completeFirstLogin] = useCompleteFirstLoginMutation();
  const email = localStorage.getItem("first_login_email") || "";

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: { email },
  });

  const password = watch("new_password");

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const result = await completeFirstLogin(data).unwrap();
      
      // Store token and user data
      dispatch(
        setCredentials({
          token: result?.access_token,
          module: result?.module,
          user: result?.module,
          detail: {
            name: result?.name,
            email: result?.email,
            id: result?.student_id || result?.email,
          },
        })
      );
      
      // Clear first login email
      localStorage.removeItem("first_login_email");
      
      toast.success("Password set successfully. Logging in...");
      setTimeout(() => {
        navigate("/student/dashboard");
      }, 500);
    } catch (err) {
      toast.error(err?.data?.detail || "Failed to set password");
    } finally {
      setLoading(false);
    }
  };

  const validatePassword = (value) => {
    if (!value) return "Password is required";
    if (value.length < 8) return "Password must be at least 8 characters";
    if (!/[A-Z]/.test(value)) return "Password must contain at least one uppercase letter";
    if (!/[a-z]/.test(value)) return "Password must contain at least one lowercase letter";
    if (!/[0-9]/.test(value)) return "Password must contain at least one digit";
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) return "Password must contain at least one special character";
    return true;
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
                Set Your Password
              </h2>
              <p
                style={{
                  fontSize: "clamp(13px, 1.6vw, 15px)",
                  color: "#94B8D8",
                  lineHeight: 1.75,
                  marginBottom: "clamp(16px, 3vw, 32px)",
                }}
              >
                Enter the OTP sent to your email and create a secure password to complete your account setup.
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
              Verify & Set Password
            </h1>
            <p style={{ fontSize: "clamp(12px, 1.6vw, 14px)", color: "#6B84A0", marginBottom: "clamp(18px, 3vw, 28px)" }}>
              Enter the 6-digit OTP from your email and choose a new password
            </p>

            <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", gap: 0 }} noValidate>
              <div style={{ marginBottom: "clamp(14px, 2.5vw, 18px)" }}>
                <label
                  htmlFor="otp"
                  style={{
                    fontSize: "clamp(12px, 1.5vw, 13px)",
                    fontWeight: 600,
                    color: "#3A5068",
                    display: "block",
                    marginBottom: 7,
                  }}
                >
                  OTP Code
                </label>
                <input
                  id="otp"
                  name="otp"
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  maxLength={6}
                  style={{
                    ...inputStyle,
                    paddingLeft: "16px",
                  }}
                  {...register("otp", {
                    required: "OTP is required",
                    pattern: {
                      value: /^\d{6}$/,
                      message: "OTP must be 6 digits",
                    },
                  })}
                />
                {errors.otp && (
                  <p style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>
                    {errors.otp.message}
                  </p>
                )}
              </div>

              <div style={{ marginBottom: "clamp(14px, 2.5vw, 18px)" }}>
                <label
                  htmlFor="new_password"
                  style={{
                    fontSize: "clamp(12px, 1.5vw, 13px)",
                    fontWeight: 600,
                    color: "#3A5068",
                    display: "block",
                    marginBottom: 7,
                  }}
                >
                  New Password
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    id="new_password"
                    name="new_password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    style={{
                      ...inputStyle,
                      paddingRight: 48,
                      borderColor: errors.new_password ? "#ef4444" : "#D9E9F8",
                    }}
                    {...register("new_password", {
                      required: "Password is required",
                      validate: validatePassword,
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    style={{
                      position: "absolute",
                      right: 13,
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "#6B84A0",
                      display: "flex",
                      alignItems: "center",
                      padding: 0,
                    }}
                  >
                    {showPassword ? (
                      <svg width="17" height="17" fill="none" viewBox="0 0 24 24">
                        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    ) : (
                      <svg width="17" height="17" fill="none" viewBox="0 0 24 24">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="2" />
                        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    )}
                  </button>
                </div>
                {errors.new_password && (
                  <p style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>
                    {errors.new_password.message}
                  </p>
                )}
                <p style={{ fontSize: "clamp(10px, 1.2vw, 11px)", color: "#6B84A0", marginTop: 4 }}>
                  Must be 8+ characters with uppercase, lowercase, digit, and special character
                </p>
              </div>

              <div style={{ marginBottom: "clamp(14px, 2.5vw, 18px)" }}>
                <label
                  htmlFor="confirm_password"
                  style={{
                    fontSize: "clamp(12px, 1.5vw, 13px)",
                    fontWeight: 600,
                    color: "#3A5068",
                    display: "block",
                    marginBottom: 7,
                  }}
                >
                  Confirm Password
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    id="confirm_password"
                    name="confirm_password"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    style={{
                      ...inputStyle,
                      paddingRight: 48,
                      borderColor: errors.confirm_password ? "#ef4444" : "#D9E9F8",
                    }}
                    {...register("confirm_password", {
                      required: "Please confirm your password",
                      validate: (value) => value === password || "Passwords do not match",
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((p) => !p)}
                    style={{
                      position: "absolute",
                      right: 13,
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "#6B84A0",
                      display: "flex",
                      alignItems: "center",
                      padding: 0,
                    }}
                  >
                    {showConfirmPassword ? (
                      <svg width="17" height="17" fill="none" viewBox="0 0 24 24">
                        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    ) : (
                      <svg width="17" height="17" fill="none" viewBox="0 0 24 24">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="2" />
                        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    )}
                  </button>
                </div>
                {errors.confirm_password && (
                  <p style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>
                    {errors.confirm_password.message}
                  </p>
                )}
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
                    Setting Password...
                  </>
                ) : (
                  "Complete Setup & Login"
                )}
              </button>

              <button
                type="button"
                onClick={() => navigate("/login")}
                style={{
                  width: "100%",
                  padding: "clamp(11px, 2vw, 14px) 0",
                  background: "white",
                  border: "1.5px solid #D9E9F8",
                  cursor: "pointer",
                  color: "#6B84A0",
                  fontSize: "clamp(13px, 1.8vw, 15px)",
                  fontWeight: 600,
                  borderRadius: 12,
                  transition: "all 0.2s",
                  fontFamily: "inherit",
                }}
              >
                Back to Login
              </button>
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
  padding: "12px 16px",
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
