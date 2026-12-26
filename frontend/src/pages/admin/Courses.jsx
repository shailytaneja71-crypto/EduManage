import { useEffect, useState } from "react";
import API from "../../api/axios";

export default function Courses() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        API.get("courses/")
            .then((response) => setCourses(response.data))
            .catch((error) => console.log(error))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="dashboard-page">
            <main className="dashboard-main dashboard-main-full">
                <header className="dashboard-header">
                    <div>
                        <p className="dashboard-eyebrow">Administration</p>
                        <h1>Courses</h1>
                    </div>
                </header>

                <section className="dashboard-content">
                    <div className="dashboard-welcome">
                        <h2>Course List</h2>
                        <p>Manage all school courses from this page.</p>
                    </div>

                    <table>
                        <thead>
                            <tr>
                                <th>Course Name</th>
                                <th>Description</th>
                                <th>Duration</th>
                                <th>Fees</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="4">Loading courses...</td></tr>
                            ) : courses.length === 0 ? (
                                <tr><td colSpan="4">No courses available.</td></tr>
                            ) : courses.map((course) => (
                                <tr key={course.id}>
                                    <td>{course.name}</td>
                                    <td>{course.description || "-"}</td>
                                    <td>{course.duration}</td>
                                    <td>{course.fees}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            </main>
        </div>
    );
}