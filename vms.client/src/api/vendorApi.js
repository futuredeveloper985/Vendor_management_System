import { apiFetch } from "../services/api";

export const getVendors = () =>
    apiFetch("/vendor");

export const createVendor = (data) =>
    apiFetch("/vendor", {
        method: "POST",
        body: JSON.stringify(data),
    });

export const updateVendor = (id, vendor) =>
    apiFetch(`/vendor/${id}`, {
        method: "PUT",
        body: JSON.stringify(vendor),
    });

export const deleteVendor = (id) =>
    apiFetch(`/vendor/${id}`, {
        method: "DELETE",
    });
