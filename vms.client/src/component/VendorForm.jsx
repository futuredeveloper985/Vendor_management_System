import { useState, useEffect } from "react";
import { createVendor, updateVendor } from "../api/vendorApi";
import "./VendorForm.css";

export default function VendorForm({ initialVendor, onSaved, clearEdit }) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        companyName: "",
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (initialVendor) {
            setForm({
                name: initialVendor.name ?? "",
                email: initialVendor.email ?? "",
                phone: initialVendor.phone ?? "",
                companyName: initialVendor.companyName ?? "",
            });
        } else {
            setForm({ name: "", email: "", phone: "", companyName: "" });
        }
    }, [initialVendor]); 

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSubmitting(true);

        try {
            if (initialVendor) {
                await updateVendor(initialVendor.id, form);
                clearEdit();
            } else {
                await createVendor(form);
            }

            setForm({ name: "", email: "", phone: "", companyName: "" });
            onSaved();
        } catch (err) {
            setError(err?.message ?? "An error occurred while saving.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form className="vendor-form" onSubmit={handleSubmit}>
            <h3>{initialVendor ? "Edit Vendor" : "Add Vendor"}</h3>

            {error && <div className="error">{error}</div>}

            <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Full name"
            />
            <input
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                type="email"
                placeholder="Email address"
            />
            <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                type="tel"
                placeholder="Phone (optional)"
            />
            <input
                name="companyName"
                value={form.companyName}
                onChange={handleChange}
                placeholder="Company (optional)"
            />

            <button type="submit" disabled={submitting}>
                {submitting ? (initialVendor ? "Updating…" : "Saving…") : (initialVendor ? "Update" : "Save")}
            </button>

            {initialVendor && (
                <button type="button" onClick={clearEdit} disabled={submitting}>
                    Cancel
                </button>
            )}
        </form>
    );
}
