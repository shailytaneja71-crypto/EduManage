import { useEffect, useState } from "react";
import API from "../../api/axios";

export default function Students() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        API.get("auth/students/")
            .then((response) => setStudents(response.data))
            .catch((error) => console.log(error))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="dashboard-page">
            <main className="dashboard-main dashboard-main-full">
                <header className="dashboard-header">
                    <div>
                        <p className="dashboard-eyebrow">Administration</p>
                        <h1>Students</h1>
                    </div>
                </header>

                <section className="dashboard-content">
                    <div className="dashboard-welcome">
                        <h2>Student List</h2>
                        <p>Manage all enrolled students from this page.</p>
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
                                <tr><td colSpan="4">Loading students...</td></tr>
                            ) : students.length === 0 ? (
                                <tr><td colSpan="4">No students available.</td></tr>
                            ) : students.map((student) => (
                                <tr key={student.id}>
                                    <td>{student.first_name} {student.last_name}</td>
                                    <td>{student.email || "-"}</td>
                                    <td>{student.phone || "-"}</td>
                                    <td>{student.is_active ? "Active" : "Inactive"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            </main>
        </div>
    );
}
