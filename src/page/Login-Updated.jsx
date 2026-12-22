import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import logo from "../assets/eBenchCampu.png";
import { Link, useNavigate } from "react-router-dom";
import { useLoginMutation } from "../redux/services/authApi";
import { useStudentLoginMutation } from "../redux/services/studentApi";
import { useDispatch } from "react-redux";
import { setCredentials } from "../redux/Slices/AuthSlice";
import toast from "react-hot-toast";
import { validateEmailByRole, getEmailPlaceholder } from "../utils/emailValidation";

export default function CreateAccount() {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  // Geolocation state for vendor login
  const [showGeoModal, setShowGeoModal] = useState(false);
  const [geoError, setGeoError] = useState("");
  const [geoLoading, setGeoLoading] = useState(false);
  const [login, { isLoading }] = useLoginMutation();
  const [studentLogin, { isLoading: studentLoginLoading }] = useStudentLoginMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      module: "student",
    },
  });

  const watchedModule = watch("module");

  // Clear email field when role changes to prevent confusion
  useEffect(() => {
    if (watchedModule) {
      setValue("email", "");
    }
  }, [watchedModule, setValue]);

  // Request geolocation when modal opens
  const requestGeo = () => {
    setGeoLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setGeoLoading(false);
          setShowGeoModal(false);
          // After successful location, navigate to vendor dashboard
          navigate("/vendor/dashboard");
          toast.success("Location access granted. Redirecting to dashboard...");
          setTimeout(() => {
            navigate("/vendor/dashboard");
          }, 500);
        },
        (err) => {
          setGeoLoading(false);
          setGeoError("Unable to retrieve location. Please enable location services and try again.");
        }
      );
    } else {
      setGeoLoading(false);
      setGeoError("Geolocation is not supported by this browser.");
    }
  };



  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  const onSubmit = async (data) => {
    if (data?.module == "student") {
      try {
        const result = await studentLogin(data).unwrap();
        
        // Handle first login (campus-added student with temporary password)
        if (result?.first_login === true) {
          // Store email for OTP flow
          localStorage.setItem("first_login_email", data.email);
          toast.success("Please verify your email and set a new password");
          setTimeout(() => {
            navigate("/student/first-login/otp");
          }, 500);
          return;
        }
        
        // Normal login
        if (result?.access_token) {
          dispatch(
            setCredentials({
              token: result?.access_token,
              module: result?.module,
              user: result?.module,
              detail: {
                name: result?.name,
                email: result?.email,
                id: result?.student_id || result?.email,
                planName: result?.plan_name,
                status: result?.is_subscribed,
                profile_complete_percentage: result?.profile_complete_percentage || 0,
                last_login: result?.last_login,
                remaining_credits: result?.remaining_credits || 0
              },
            })
          );
          toast.success("Student Login Success!");
          setTimeout(() => {
            navigate("/student/dashboard");
          }, 500);
        }
      } catch (err) {
        toast.error(err?.data?.detail ?? "Login failed. Please check your credentials.");
      }
      return;
    }
    try {
      const result = await login(data).unwrap();
      if (result?.access_token) {
        dispatch(
          setCredentials({
            token: result?.access_token,
            module: result?.module,
            user: result?.module == "student" ? result?.module : result.role,
            detail: {
              name: result?.name,
              email: result?.email,
              id: result?.vendor_id,
              planName: result?.plan_name,
              status: result?.is_subscribed,
              profile_complete_percentage: result?.profile_complete_percentage || 0,
              last_login: result?.last_login,
              remaining_credits: result?.remaining_credits || 0
            },
          })
        );
        setShowGeoModal(true);
      }

    } catch (err) {
      if (err?.data?.email && !err?.data?.is_verified) {
        navigate(`/otp-verify?email=${err?.data?.email}`);
        setTimeout(() => {
          toast.success("Pls verify your account");
        }, 500);
        return;
      }
      toast.error(err?.data?.detail ?? "Internal Server Error");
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

      {/* Full page centered */}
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
            maxWidth: 900,
            width: "100%",
            borderRadius: "clamp(16px, 3vw, 24px)",
            overflow: "hidden",
            boxShadow: "0 32px 80px rgba(43,127,255,0.15)",
          }}
          className="signup-card"
        >
          {/* ── LEFT PANEL ── */}
          <div
            className="signup-left-panel"
            style={{
              flex: "1 1 300px",
              minWidth: 0,
              background: "linear-gradient(180deg, #0F2744, #1A3F6E)",
              padding: "clamp(24px, 4vw, 48px) clamp(20px, 3.5vw, 40px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: "auto",
            }}
          >
            {/* Logo */}
            <div className="cursor-pointer" onClick={() => navigate('/')} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <img src={logo} alt="eBench Logo" style={{ width: "clamp(80px, 12vw, 110px)", objectFit: "contain" }} />
            </div>

            {/* Middle content */}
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
                Welcome back!
              </h2>
              <p
                style={{
                  fontSize: "clamp(13px, 1.6vw, 15px)",
                  color: "#94B8D8",
                  lineHeight: 1.75,
                  marginBottom: "clamp(16px, 3vw, 32px)",
                }}
              >
                Log in to manage vendor operations, collaborate efficiently, and access AI-powered tools.
              </p>

              {[
                ["🌐", "Global vendor network"],
                ["⚡", "Smart workflow automation"],
                ["📊", "Insightful analytics"],
                ["🤖", "AI-driven vendor management"],
              ].map(([icon, label]) => (
                <div
                  key={label}
                  style={{ display: "flex", alignItems: "center", gap: "clamp(10px, 1.5vw, 14px)", marginBottom: "clamp(10px, 2vw, 18px)" }}
                >
                  <div
                    style={{
                      width: "clamp(30px, 4vw, 38px)",
                      height: "clamp(30px, 4vw, 38px)",
                      borderRadius: 11,
                      background: "rgba(43,127,255,0.2)",
                      border: "1px solid rgba(43,127,255,0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "clamp(13px, 1.8vw, 16px)",
                      flexShrink: 0,
                    }}
                  >
                    {icon}
                  </div>
                  <span style={{ fontSize: "clamp(12px, 1.5vw, 14px)", color: "#CBD5E1" }}>{label}</span>
                </div>
              ))}
            </div>


            <div style={{ fontSize: "clamp(10px, 1.2vw, 12px)", color: "#6B84A0", marginTop: "clamp(16px, 3vw, 24px)" }}>© 2026 eBench</div>
          </div>


          {/* ── RIGHT PANEL ── */}
          <div
            style={{
              flex: "1 1 320px",
              minWidth: 0,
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
              Log In
            </h1>
            <p style={{ fontSize: "clamp(12px, 1.6vw, 14px)", color: "#6B84A0", marginBottom: "clamp(18px, 3vw, 28px)" }}>
              Don't have a vendor account?{" "}
              <Link
                to="/signup"
                style={{ color: "#2B7FFF", fontWeight: 700, textDecoration: "none" }}
              >
                Sign up free →
              </Link>
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              style={{ display: "flex", flexDirection: "column", gap: 0 }}
              noValidate
            >
              {/* ── Login As (module selector) ── */}
              <div style={{ marginBottom: "clamp(14px, 2.5vw, 20px)" }}>
                <label
                  style={{
                    fontSize: "clamp(12px, 1.5vw, 13px)",
                    fontWeight: 600,
                    color: "#3A5068",
                    display: "block",
                    marginBottom: 10,
                  }}
                >
                  Login as
                </label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(8px, 1.5vw, 10px)" }}>
                  {["student", "campus"].map((mod) => (
                    <label
                      key={mod}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "clamp(9px, 1.5vw, 11px) clamp(10px, 1.8vw, 14px)",
                        borderRadius: 12,
                        border: `1.5px solid ${watchedModule === mod ? "#2B7FFF" : "#D9E9F8"}`,
                        background: watchedModule === mod ? "#EAF3FF" : "white",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        minWidth: 0,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "clamp(6px, 1.2vw, 10px)", minWidth: 0 }}>
                        {/* Custom radio */}
                        <div
                          style={{
                            width: 16,
                            height: 16,
                            borderRadius: "50%",
                            border: `2px solid ${watchedModule === mod ? "#2B7FFF" : "#C3D8EF"}`,
                            background: watchedModule === mod ? "#2B7FFF" : "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            transition: "all 0.2s",
                          }}
                        >
                          {watchedModule === mod && (
                            <div
                              style={{
                                width: 6,
                                height: 6,
                                borderRadius: "50%",
                                background: "white",
                              }}
                            />
                          )}
                        </div>
                        <input
                          type="radio"
                          value={mod}
                          {...register("module")}
                          style={{ display: "none" }}
                        />
                        <span
                          style={{
                            fontSize: "clamp(12px, 1.5vw, 14px)",
                            fontWeight: 600,
                            color: watchedModule === mod ? "#0F2744" : "#6B84A0",
                            textTransform: "capitalize",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {mod}
                        </span>
                      </div>
                      {watchedModule === mod && (
                        <span
                          className="signup-selected-badge"
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: "#2B7FFF",
                            background: "#DBEAFE",
                            padding: "2px 8px",
                            borderRadius: 999,
                            flexShrink: 0,
                            marginLeft: 6,
                          }}
                        >
                          Selected
                        </span>
                      )}
                    </label>
                  ))}
                </div>
              </div>

              {/* ── Email ── */}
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
                      <path
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        stroke="#6B84A0"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={getEmailPlaceholder(watchedModule)}
                    style={{
                      ...inputStyle,
                      borderColor: errors.email ? "#ef4444" : "#D9E9F8"
                    }}
                    onFocus={focusIn}
                    onBlur={focusOut}
                    {...register("email", {
                      required: "Email is required",
                      validate: (value) => {
                        const validation = validateEmailByRole(value, watchedModule);
                        return validation.isValid || validation.message;
                      }
                    })}
                  />
                </div>
                {errors.email && (
                  <p style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>
                    {errors.email.message}
                  </p>
                )}
                {watchedModule && (
                  <p style={{ color: "#6B84A0", fontSize: 12, marginTop: 4 }}>
                    {watchedModule === "campus"
                      ? "Use your work email (e.g., work@company.com)"
                      : "Use your personal email (e.g., personal@gmail.com)"
                    }
                  </p>
                )}
              </div>

              {/* ── Password ── */}
              <div style={{ marginBottom: 6 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 7,
                  }}
                >
                  <label
                    style={{ fontSize: "clamp(12px, 1.5vw, 13px)", fontWeight: 600, color: "#3A5068" }}
                    htmlFor="password"
                  >
                    Password
                  </label>
                </div>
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
                      <rect x="3" y="11" width="18" height="11" rx="2" stroke="#6B84A0" strokeWidth="2" />
                      <path d="M7 11V7a5 5 0 0110 0v4" stroke="#6B84A0" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    style={{
                      ...inputStyle,
                      paddingRight: 48,
                      borderColor: errors.password ? "#ef4444" : "#D9E9F8"
                    }}
                    onFocus={focusIn}
                    onBlur={focusOut}
                    {...register("password", {
                      required: "Password is required"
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
                <Link className="flex justify-end mt-2"
                  to="/forgot-password"
                  style={{
                    fontSize: "clamp(11px, 1.4vw, 13px)",
                    fontWeight: 600,
                    color: "#2B7FFF",
                    textDecoration: "none",
                  }}
                >
                  Forgot password?
                </Link>
                {errors.password && (
                  <p style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* ── Remember me ── */}
              {/* <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: "clamp(16px, 3vw, 24px)",
                  cursor: "pointer",
                  marginTop: 14,
                }}
                onClick={() => setRemember((r) => !r)}
              >
                <div
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 6,
                    border: `2px solid ${remember ? "#2B7FFF" : "#C3D8EF"}`,
                    background: remember ? "#2B7FFF" : "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    transition: "all 0.2s",
                  }}
                >
                  {remember && (
                    <svg width="11" height="11" fill="none" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <span style={{ fontSize: 14, color: "#3A5068" }}>
                  Remember me for 30 days
                </span>
              </div> */}

              {/* ── Submit ── */}
              <button
                type="submit"
                disabled={isLoading}
                style={{
                  width: "100%",
                  padding: "clamp(11px, 2vw, 14px) 0",
                  background: isLoading
                    ? "linear-gradient(135deg, #93C5FD, #7DD3FC)"
                    : "linear-gradient(135deg, #2B7FFF, #0FA8E0)",
                  border: "none",
                  cursor: isLoading ? "not-allowed" : "pointer",
                  color: "white",
                  fontSize: "clamp(13px, 1.8vw, 15px)",
                  fontWeight: 700,
                  borderRadius: 12,
                  boxShadow: isLoading ? "none" : "0 6px 24px rgba(43,127,255,0.4)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  fontFamily: "inherit",
                  marginBottom: "clamp(12px, 2.5vw, 18px)",
                }}
                onMouseEnter={(e) => {
                  if (!isLoading) {
                    e.currentTarget.style.transform = "translateY(-1px)";
                    e.currentTarget.style.boxShadow = "0 10px 32px rgba(43,127,255,0.5)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "";
                  e.currentTarget.style.boxShadow = isLoading
                    ? "none"
                    : "0 6px 24px rgba(43,127,255,0.4)";
                }}
              >
                {isLoading ? (
                  <>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      style={{ animation: "spin 1s linear infinite" }}
                    >
                      <path
                        d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    Log In →
                  </>
                )}
              </button>

              {/* ── Divider ── */}
              {/* <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "clamp(10px, 2vw, 16px)" }}>
                <div style={{ flex: 1, height: 1, background: "#E2EDF8" }} />
                <span style={{ fontSize: "clamp(11px, 1.3vw, 12px)", color: "#94B8D8", whiteSpace: "nowrap" }}>or continue with</span>
                <div style={{ flex: 1, height: 1, background: "#E2EDF8" }} />
              </div> */}

              {/* ── Social buttons ── */}
              {/* <div style={{ display: "flex", gap: "clamp(8px, 1.5vw, 12px)" }}>
                {["Google", "LinkedIn"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    style={{
                      flex: 1,
                      padding: "clamp(9px, 1.6vw, 11px) 0",
                      background: "white",
                      border: "1.5px solid #D9E9F8",
                      borderRadius: 12,
                      cursor: "pointer",
                      fontSize: "clamp(12px, 1.5vw, 14px)",
                      fontWeight: 600,
                      color: "#3A5068",
                      transition: "all 0.2s",
                      fontFamily: "inherit",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#2B7FFF";
                      e.currentTarget.style.color = "#2B7FFF";
                      e.currentTarget.style.background = "#F0F7FF";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#D9E9F8";
                      e.currentTarget.style.color = "#3A5068";
                      e.currentTarget.style.background = "white";
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div> */}
            </form>

            {/* Geolocation Modal */}
            {showGeoModal && (
              <div style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.6)",
                backdropFilter: "blur(8px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1000,
                padding: "16px",
              }}>
                <div style={{
                  background: "#fff",
                  borderRadius: 12,
                  padding: "clamp(20px, 4vw, 24px) clamp(20px, 5vw, 32px)",
                  maxWidth: 360,
                  width: "100%",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
                  textAlign: "center",
                }}>
                  <h2 style={{ marginBottom: 12, color: "#111", fontSize: "clamp(17px, 2.5vw, 20px)", fontWeight: "600" }}>Enable Geolocation</h2>
                  <p style={{ marginBottom: 16, color: "#555", fontSize: "clamp(13px, 1.8vw, 14px)" }}>
                    {geoError || "We need your location to provide personalized services. Please allow location access."}
                  </p>
                  <button
                    onClick={requestGeo}
                    disabled={geoLoading}
                    style={{
                      background: geoLoading ? "#a5b4fc" : "#6366f1",
                      color: "#fff",
                      border: "none",
                      borderRadius: 8,
                      padding: "8px 16px",
                      cursor: geoLoading ? "not-allowed" : "pointer",
                      fontSize: "clamp(13px, 1.7vw, 14px)",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      width: '100%'
                    }}
                  >
                    {geoLoading ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ margin: "0", height: "16px", width: "16px" }}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        className="animate-spin"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          opacity="0.25"
                        />
                        <path
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        />
                      </svg>
                    ) : null}
                    {geoError ? "Retry" : "Allow Location"}
                  </button>
                </div>
              </div>
            )}

          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');

        /* Laptop and up: side-by-side layout */
        @media (min-width: 768px) {
          .signup-card {
            flex-direction: row !important;
          }
          .signup-left-panel {
            min-height: 560px !important;
          }
        }

        /* Mobile: hide the "Selected" badge to save space */
        @media (max-width: 479px) {
          .signup-selected-badge {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

/* ── Shared input style ── */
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

const focusIn = (e) => {
  e.target.style.borderColor = "#2B7FFF";
  e.target.style.boxShadow = "0 0 0 3px rgba(43,127,255,0.1)";
};

const focusOut = (e) => {
  e.target.style.borderColor = "#D9E9F8";
  e.target.style.boxShadow = "none";
};