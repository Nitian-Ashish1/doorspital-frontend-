import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

const formatTimer = (seconds) => {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
};

const PharmacyOTPModal = ({ isOpen, onClose, email = "", onVerify, onResend }) => {
  const portalNodeRef = useRef(null);
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(45);

  if (portalNodeRef.current === null && typeof document !== "undefined") {
    portalNodeRef.current = document.createElement("div");
  }

  useEffect(() => {
    const portalNode = portalNodeRef.current;
    if (!portalNode) return undefined;
    document.body.appendChild(portalNode);
    return () => {
      document.body.removeChild(portalNode);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimer(45);
      setOtp("");
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || timer === 0) return undefined;
    const id = setInterval(() => {
      setTimer((prev) => Math.max(prev - 1, 0));
    }, 1000);
    return () => clearInterval(id);
  }, [isOpen, timer]);

  if (!isOpen || !portalNodeRef.current) return null;

  const isResendDisabled = timer > 0;

  const handleSubmit = (event) => {
    event.preventDefault();
    onVerify?.(otp);
  };

  const handleResend = () => {
    if (timer > 0) return;
    setTimer(45);
    onResend?.();
  };

  const modal = (
    <div className="fixed inset-0 z-[1100] flex items-center justify-center px-4 py-6">
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-xs rounded-[32px] bg-white p-6 shadow-[0_25px_60px_rgba(15,23,42,0.35)]">
        <button
          type="button"
          className="absolute right-4 top-4 text-slate-500 transition hover:text-slate-700"
          aria-label="Close OTP modal"
          onClick={onClose}
        >
          ✕
        </button>
        <div className="space-y-1 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-emerald-600">
            Pharmacy Verification
          </p>
          <h3 className="text-2xl font-semibold text-slate-900">Verify OTP</h3>
          <p className="text-sm text-slate-500">
            We sent a one-time password to the owner email address below.
          </p>
        </div>
        <form className="mt-6 space-y-4 text-sm text-slate-700" onSubmit={handleSubmit}>
          <div>
            <label className="block font-medium text-slate-600">Owner Email Address</label>
            <input
              type="email"
              value={email}
              readOnly
              className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-500"
            />
          </div>
          <div>
            <label className="block font-medium text-slate-600">One-time Password</label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              name="otp"
              value={otp}
              onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))}
              className="mt-1 w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
              placeholder="Enter 6-digit code"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-blue-700 to-emerald-500 px-4 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:opacity-90"
          >
            Verify
          </button>
        </form>
        <div className="mt-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">
          <span>Resend OTP</span>
          <button
            type="button"
            onClick={handleResend}
            disabled={isResendDisabled}
            className="ml-2 text-xs font-semibold uppercase tracking-[0.3em] text-blue-600 transition hover:text-blue-800 disabled:text-slate-300"
          >
            {isResendDisabled ? formatTimer(timer) : "Send again"}
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modal, portalNodeRef.current);
};

export default PharmacyOTPModal;
