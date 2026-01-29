import { deleteVendor } from "../api/vendorApi";
import "./VendorList.css";

export default function VendorList({ vendors, setEditVendor, loadVendors, loading }) {
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this vendor?")) return;

        await deleteVendor(id);
        await loadVendors();
    };

    if (loading) return <p>Loading vendors...</p>;

    return (
        <>
            <table className="vendor-table" border="1" cellPadding="8" width="100%">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Company</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {vendors.map(v => (
                        <tr key={v.id}>
                            <td>{v.name}</td>
                            <td>{v.email}</td>
                            <td>{v.companyName}</td>
                            <td>
                                <button type="button" onClick={() => setEditVendor(v)}>
                                    Edit
                                </button>

                                <button type="button" onClick={() => handleDelete(v.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}
