import { useEffect, useState } from "react";
import API from "../../api/axios";

export default function Teachers() {
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        API.get("auth/teachers/")
            .then((response) => setTeachers(response.data))
            .catch((error) => console.log(error))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="dashboard-page">
            <main className="dashboard-main dashboard-main-full">
                <header className="dashboard-header">
                    <div>
                        <p className="dashboard-eyebrow">Administration</p>
                        <h1>Teachers</h1>
                    </div>
                </header>

                <section className="dashboard-content">
                    <div className="dashboard-welcome">
                        <h2>Teacher List</h2>
                        <p>Manage all teaching staff from this page.</p>
                    </div>

                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="4">Loading teachers...</td></tr>
                            ) : teachers.length === 0 ? (
                                <tr><td colSpan="4">No teachers available.</td></tr>
                            ) : teachers.map((teacher) => (
                                <tr key={teacher.id}>
                                    <td>{teacher.first_name} {teacher.last_name}</td>
                                    <td>{teacher.email || "-"}</td>
                                    <td>{teacher.phone || "-"}</td>
                                    <td>{teacher.is_active ? "Active" : "Inactive"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            </main>
        </div>
    );
}
