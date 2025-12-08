import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const PharmacyLoginModal = ({ isOpen, onClose, onOpenSignup }) => {
  const portalNodeRef = useRef(null);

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

  if (!isOpen || !portalNodeRef.current) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    // TODO: hook up actual pharmacy authentication.
  };

  const modalContent = (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center px-4 py-6">
      <div
        className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <button
          type="button"
          className="absolute right-5 top-5 text-slate-500 transition hover:text-slate-700"
          onClick={onClose}
          aria-label="Close pharmacy login modal"
        >
          X
        </button>
        <div className="mb-6 space-y-1 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
            Medical Shop
          </p>
          <h3 className="text-2xl font-semibold text-slate-900">Login to Pharmacy</h3>
          <p className="text-sm text-slate-500">
            Access your shop dashboard and fulfil prescriptions.
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-slate-600">
            Email or Phone
            <input
              type="text"
              placeholder="example@pharmacy.com"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
              required
            />
          </label>

          <label className="block text-sm font-medium text-slate-600">
            Password
            <input
              type="password"
              placeholder="Enter your password"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
              required
            />
          </label>

          <div className="flex items-center justify-between">
            <button
              type="button"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
              onClick={() => {
                // TODO: navigate to pharmacy password reset flow.
              }}
            >
              Forgot password?
            </button>
            <button
              type="button"
              className="text-sm font-semibold text-emerald-600 hover:text-emerald-700"
              onClick={() => {
                onOpenSignup?.();
              }}
            >
              Sign up
            </button>
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-blue-700 to-emerald-500 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:opacity-95"
          >
            Continue to login
          </button>
        </form>
      </div>
    </div>
  );

  return createPortal(modalContent, portalNodeRef.current);
};

export default PharmacyLoginModal;
