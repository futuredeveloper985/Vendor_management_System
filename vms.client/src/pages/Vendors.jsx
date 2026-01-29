import { useEffect, useState } from "react";
import { getVendors } from "../api/vendorApi";
import VendorForm from "../component/VendorForm";
import VendorList from "../component/VendorList";
import "./Vendors.css";

export default function Vendors() {
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editVendor, setEditVendor] = useState(null);

    const loadVendors = async () => {
        try {
            const data = await getVendors();
            setVendors(data);
        } catch (err) {
            console.error(err);
            alert("Failed to load vendors");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadVendors();
    }, []);

    return (
        <div className="vendors-page">
            <h1>Vendor Management</h1>

            <VendorForm
                initialVendor={editVendor}
                onSaved={loadVendors}
                clearEdit={() => setEditVendor(null)}
            />

            <VendorList
                vendors={vendors}
                setEditVendor={setEditVendor}
                loadVendors={loadVendors}
                loading={loading}
            />
        </div>
    );
}
