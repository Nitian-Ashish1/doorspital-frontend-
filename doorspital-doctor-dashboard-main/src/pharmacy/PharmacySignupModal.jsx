import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const defaultFields = {
  pharmacyName: "",
  storeType: "",
  licenseNumber: "",
  licenseAuthority: "",
  licenseExpiry: "",
  gstNumber: "",
  storeAddress: "",
  city: "",
  state: "",
  pinCode: "",
  storeContact: "",
  ownerName: "",
  ownerMobile: "",
  ownerEmail: "",
  pharmacistName: "",
  pharmacistRegistration: "",
};

const PharmacySignupModal = ({ isOpen, onClose, onSubmit }) => {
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
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    const formData = new FormData(form);
    const ownerEmail = formData.get("ownerEmail")?.toString() ?? "";
    onSubmit?.({ ownerEmail, formData });
  };

  const modal = (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center px-4 py-6">
      <div
        className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-lg rounded-[40px] bg-gradient-to-br from-blue-600 to-blue-500 p-[4px] shadow-[0_20px_60px_rgba(15,23,42,0.5)]">
        <div className="relative rounded-[36px] bg-white">
          <button
            type="button"
            className="absolute right-5 top-5 text-slate-500 transition hover:text-slate-700"
            onClick={onClose}
            aria-label="Close signup modal"
          >
            X
          </button>
          <div className="rounded-[34px] border border-white bg-white px-6 pb-6 pt-8 shadow-[0_15px_45px_rgba(15,23,42,0.35)]">
            <div className="space-y-2 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.5em] text-emerald-600">
                Medical Shop
              </p>
              <h3 className="text-2xl font-semibold text-slate-900">Pharmacy Signup</h3>
              <p className="text-sm text-slate-500">
                Share your details to register your shop with Doorspital.
              </p>
            </div>

            <div className="mt-6">
              <form
                className="max-h-[calc(100vh-230px)] space-y-5 overflow-y-auto px-2 pb-2 text-sm text-slate-700 scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100"
                onSubmit={handleSubmit}
              >
                <div className="space-y-1">
                  <label className="block font-medium text-slate-600">Pharmacy Name</label>
                  <input
                    type="text"
                    name="pharmacyName"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                    placeholder="Healthy Care Pharmacy"
                    defaultValue={defaultFields.pharmacyName}
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="block font-medium text-slate-600">Store Type</label>
                  <select
                    name="storeType"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select type
                    </option>
                    <option value="retail">Retail</option>
                    <option value="wholesale">Wholesale</option>
                    <option value="clinic">Clinic</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block font-medium text-slate-600">Pharmacy License Number</label>
                  <input
                    type="text"
                    name="licenseNumber"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="block font-medium text-slate-600">License Issuing Authority</label>
                  <input
                    type="text"
                    name="licenseAuthority"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="block font-medium text-slate-600">Drug License Expiry Date</label>
                  <input
                    type="date"
                    name="licenseExpiry"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="block font-medium text-slate-600">GST Number</label>
                  <input
                    type="text"
                    name="gstNumber"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="block font-medium text-slate-600">Store Address</label>
                  <textarea
                    name="storeAddress"
                    rows={3}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                    placeholder="Street, Landmark, Area"
                    required
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-1">
                    <label className="block font-medium text-slate-600">City</label>
                    <input
                      type="text"
                      name="city"
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block font-medium text-slate-600">State</label>
                    <input
                      type="text"
                      name="state"
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-1">
                    <label className="block font-medium text-slate-600">PIN Code</label>
                    <input
                      type="text"
                      name="pinCode"
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block font-medium text-slate-600">Store Contact Number</label>
                    <input
                      type="tel"
                      name="storeContact"
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block font-medium text-slate-600">Owner Full Name</label>
                  <input
                    type="text"
                    name="ownerName"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-1">
                    <label className="block font-medium text-slate-600">Owner Mobile Number</label>
                    <input
                      type="tel"
                      name="ownerMobile"
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block font-medium text-slate-600">Owner Email Address</label>
                    <input
                      type="email"
                      name="ownerEmail"
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-1">
                    <label className="block font-medium text-slate-600">Pharmacist Name</label>
                    <input
                      type="text"
                      name="pharmacistName"
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block font-medium text-slate-600">Pharmacist Registration Number</label>
                    <input
                      type="text"
                      name="pharmacistRegistration"
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-3 w-full rounded-2xl bg-gradient-to-r from-blue-700 to-emerald-500 px-4 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:opacity-95"
                >
                  Create Account
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modal, portalNodeRef.current);
};

export default PharmacySignupModal;
