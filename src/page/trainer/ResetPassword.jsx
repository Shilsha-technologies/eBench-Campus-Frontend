import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import toast from "react-hot-toast";
import campusLogo from "../../assets/eBenchCampu.png";
import { useLocation, useNavigate } from "react-router-dom";
import {
  useStaffVerifyPasswordResetOtpMutation,
  useStaffResetPasswordMutation,
} from "../../redux/services/trainingApi";

/* ── Password strength calculator ── */
function getStrength(password) {
  if (!password) return { score: 0, label: "", color: "#E2EDF8" };
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  const levels = [
    { label: "", color: "#E2EDF8" },
    { label: "Weak", color: "#EF4444" },
    { label: "Fair", color: "#F97316" },
    { label: "Good", color: "#EAB308" },
    { label: "Strong", color: "#22C55E" },
    { label: "Very Strong", color: "#16A34A" },
  ];
  return { score, ...levels[score] };
}

/* ── Step-specific schemas ── */
const otpSchema = Yup.object({
  otp: Yup.string()
    .required("OTP is required")
    .length(6, "OTP must be 6 digits"),
});

const passwordSchema = Yup.object({
  newPassword: Yup.string()
    .required("New password is required")
    .min(6, "Must be at least 6 characters")
    .matches(/[A-Z]/, "Add at least one uppercase letter")
    .matches(/[0-9]/, "Add at least one number"),
  confirmPassword: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref("newPassword")], "Passwords do not match"),
});

export default function TrainerResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = new URLSearchParams(location.search).get("email");

  const [step, setStep] = useState(1); // 1: OTP, 2: New Password
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [verifyOtp, { isLoading: isVerifying }] =
    useStaffVerifyPasswordResetOtpMutation();
  const [resetPassword, { isLoading: isResetting }] =
    useStaffResetPasswordMutation();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm({
    resolver: yupResolver(step === 1 ? otpSchema : passwordSchema),
    mode: "onChange",
    shouldUnregister: true,
  });

  const newPassword = watch("newPassword", "");
  const strength = getStrength(newPassword);

  /* ── Guard: email must exist in URL ── */
  useEffect(() => {
    if (!email) {
      toast.error("Missing email in URL");
      navigate("/trainer/login");
    }
  }, [email, navigate]);

  /* ── OTP verification submit ── */
  const onOtpSubmit = async (data) => {
    try {
      const result = await verifyOtp({ email, otp: data.otp }).unwrap();
      console.log("verifyOtp result:", result);
      if (result?.status) {
        toast.success("OTP verified successfully");
        setStep(2);
      } else {
        toast.error(result?.detail || "Invalid OTP");
      }
    } catch (error) {
      console.error("verifyOtp error:", error);
      toast.error(error?.data?.detail || "Invalid OTP");
    }
  };

  /* ── Password reset submit ── */
  const onPasswordSubmit = async (data) => {
    try {
      const result = await resetPassword({
        email,
        new_password: data.newPassword,
        confirm_password: data.confirmPassword,
      }).unwrap();
      console.log("resetPassword result:", result);
      if (result?.status) {
        toast.success("Password reset successfully");
        setTimeout(() => {
          navigate("/trainer/login");
        }, 1000);
      } else {
        toast.error(result?.detail || "Failed to reset password");
      }
    } catch (error) {
      console.error("resetPassword error:", error);
      toast.error(error?.data?.detail || "Failed to reset password");
    }
  };

  return (
    <div className="min-h-screen bg-[#042C53] flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background decorative circles */}
      <div className="absolute w-80 h-80 rounded-full bg-[#0C447C] -top-20 -left-20 z-0" />
      <div className="absolute w-60 h-60 rounded-full bg-[#0C447C] -bottom-16 -right-16 z-0" />
      <div className="absolute w-36 h-36 rounded-full bg-[#185FA5] bottom-16 left-10 opacity-40 z-0" />

      {/* Dot grid background */}
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle, #378ADD 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="bg-white rounded-2xl w-full px-9 py-10 z-10 border border-[#B5D4F4] shadow-none"
        style={{ maxWidth: 420 }}
      >
        {/* Card Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-full bg-[#E6F1FB] border-2 border-[#B5D4F4] flex items-center justify-center mb-4">
            <img src={campusLogo} alt="" />
          </div>
          <h1 className="text-[#042C53] text-2xl font-semibold tracking-tight">
            {step === 1 ? "Verify OTP" : "Set New Password"}
          </h1>
          <p className="text-[#378ADD] text-sm mt-1">
            {step === 1
              ? "Enter the OTP sent to your email"
              : "Create your new password"}
          </p>
        </div>

        {step === 1 ? (
          <form onSubmit={handleSubmit(onOtpSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#0C447C] mb-1.5 tracking-wide">
                Email
              </label>
              <input
                type="email"
                value={email || ""}
                disabled
                className="w-full px-3 py-2.5 text-sm bg-[#F4F9FF] border border-[#B5D4F4] rounded-lg text-[#042C53] opacity-60"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0C447C] mb-1.5 tracking-wide">
                OTP *
              </label>
              <input
                type="text"
                {...register("otp")}
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                className="w-full px-3 py-2.5 text-sm bg-[#F4F9FF] border border-[#B5D4F4] rounded-lg text-[#042C53] placeholder-[#85B7EB] outline-none focus:border-[#378ADD] focus:ring-2 focus:ring-[#378ADD]/20 focus:bg-white transition-all"
              />
              {errors.otp && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.otp.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full py-2.5 bg-[#185FA5] cursor-pointer hover:bg-[#0C447C] active:scale-[0.99] text-white text-sm font-semibold rounded-lg transition-all tracking-wide mt-2"
            >
              {isVerifying ? "Verifying..." : "Verify OTP"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleSubmit(onPasswordSubmit)} className="space-y-4">
            {/* New Password */}
            <div>
              <label className="block text-xs font-semibold text-[#0C447C] mb-1.5 tracking-wide">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNew ? "text" : "password"}
                  {...register("newPassword")}
                  placeholder="Create a strong password"
                  className="w-full pl-9 pr-10 py-2.5 text-sm bg-[#F4F9FF] border border-[#B5D4F4] rounded-lg text-[#042C53] placeholder-[#85B7EB] outline-none focus:border-[#378ADD] focus:ring-2 focus:ring-[#378ADD]/20 focus:bg-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  className="absolute cursor-pointer right-3 top-1/2 -translate-y-1/2 text-[#85B7EB] hover:text-[#378ADD] transition-colors"
                >
                  {showNew ? (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 14 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    >
                      <path d="M1 7s2.5-4.5 6-4.5S13 7 13 7s-2.5 4.5-6 4.5S1 7 1 7z" />
                      <circle cx="7" cy="7" r="1.8" />
                      <line
                        x1="2"
                        y1="2"
                        x2="12"
                        y2="12"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      />
                    </svg>
                  ) : (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 14 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    >
                      <path d="M1 7s2.5-4.5 6-4.5S13 7 13 7s-2.5 4.5-6 4.5S1 7 1 7z" />
                      <circle cx="7" cy="7" r="1.8" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.newPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.newPassword.message}
                </p>
              )}

              {/* Strength meter */}
              {newPassword && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        style={{
                          flex: 1,
                          height: 3,
                          borderRadius: 999,
                          background:
                            i <= strength.score
                              ? strength.color
                              : "#E2EDF8",
                        }}
                      />
                    ))}
                  </div>
                  {strength.label && (
                    <span
                      className="text-xs font-semibold"
                      style={{ color: strength.color }}
                    >
                      {strength.label}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-semibold text-[#0C447C] mb-1.5 tracking-wide">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  {...register("confirmPassword")}
                  placeholder="Confirm your new password"
                  className="w-full pl-9 pr-10 py-2.5 text-sm bg-[#F4F9FF] border border-[#B5D4F4] rounded-lg text-[#042C53] placeholder-[#85B7EB] outline-none focus:border-[#378ADD] focus:ring-2 focus:ring-[#378ADD]/20 focus:bg-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute cursor-pointer right-3 top-1/2 -translate-y-1/2 text-[#85B7EB] hover:text-[#378ADD] transition-colors"
                >
                  {showConfirm ? (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 14 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    >
                      <path d="M1 7s2.5-4.5 6-4.5S13 7 13 7s-2.5 4.5-6 4.5S1 7 1 7z" />
                      <circle cx="7" cy="7" r="1.8" />
                      <line
                        x1="2"
                        y1="2"
                        x2="12"
                        y2="12"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      />
                    </svg>
                  ) : (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 14 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    >
                      <path d="M1 7s2.5-4.5 6-4.5S13 7 13 7s-2.5 4.5-6 4.5S1 7 1 7z" />
                      <circle cx="7" cy="7" r="1.8" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isResetting || !isValid}
              className="w-full py-2.5 bg-[#185FA5] cursor-pointer hover:bg-[#0C447C] active:scale-[0.99] text-white text-sm font-semibold rounded-lg transition-all tracking-wide mt-2"
            >
              {isResetting ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}

        {/* Back to login */}
        <div className="mt-5 text-center text-xs text-[#85B7EB]">
          <span
            onClick={() => navigate("/trainer/login")}
            className="cursor-pointer text-[#378ADD] hover:underline"
          >
            Back to Login
          </span>
        </div>
      </motion.div>
    </div>
  );
}
