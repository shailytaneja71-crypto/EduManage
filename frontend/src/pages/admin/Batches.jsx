import { useEffect, useState } from "react";
import API from "../../api/axios";

export default function Batches() {
    const [batches, setBatches] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        API.get("batches/")
            .then((response) => setBatches(response.data))
            .catch((error) => console.log(error))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="dashboard-page">
            <main className="dashboard-main dashboard-main-full">
                <header className="dashboard-header">
                    <div>
                        <p className="dashboard-eyebrow">Administration</p>
                        <h1>Batches</h1>
                    </div>
                </header>

                <section className="dashboard-content">
                    <div className="dashboard-welcome">
                        <h2>Batch List</h2>
                        <p>Manage all school batches from this page.</p>
                    </div>

                    <table>
                        <thead>
                            <tr>
                                <th>Batch Name</th>
                                <th>Course</th>
                                <th>Teacher</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="4">Loading batches...</td></tr>
                            ) : batches.length === 0 ? (
                                <tr><td colSpan="4">No batches available.</td></tr>
                            ) : batches.map((batch) => (
                                <tr key={batch.id}>
                                    <td>{batch.name}</td>
                                    <td>{batch.course}</td>
                                    <td>{batch.teacher || "-"}</td>
                                    <td>Active</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            </main>
        </div>
    );
}
