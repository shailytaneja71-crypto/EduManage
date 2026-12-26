import { Link } from 'react-router-dom';

function AdminDashboard() {

    return (
        <div className="dashboard-page">

            <aside className="dashboard-sidebar">
                <div className="sidebar-brand">
                    <span className="sidebar-brand-mark">E</span>
                    <span>EduManage</span>
                </div>

                <nav className="sidebar-nav" aria-label="Admin navigation">
                    <Link
                        className="sidebar-nav-item active"
                        to="/admin"
                        style={{ textDecoration: 'none' }}
                    >
                        Dashboard
                    </Link>
                    <Link
                        className="sidebar-nav-item"
                        to="/admin/students"
                        style={{ textDecoration: 'none' }}
                    >
                        Students
                    </Link>
                    <Link
                        className="sidebar-nav-item"
                        to="/admin/teachers"
                        style={{ textDecoration: 'none' }}
                    >
                        Teachers
                    </Link>
                    <Link
                        className="sidebar-nav-item"
                        to="/admin/courses"
                        style={{ textDecoration: 'none' }}
                    >
                        Courses
                    </Link>
                    <Link
                        className="sidebar-nav-item"
                        to="/admin/batches"
                        style={{ textDecoration: 'none' }}
                    >
                        Batches
                    </Link>
                </nav>

                <div className="sidebar-footer">Admin Portal</div>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <p className="dashboard-eyebrow">Administration</p>
                        <h1>Admin Dashboard</h1>
                    </div>
                    <div className="dashboard-profile">
                        <span className="profile-avatar">A</span>
                        <div>
                            <strong>Administrator</strong>
                            <small>School Admin</small>
                        </div>
                    </div>
                </header>

                <section className="dashboard-content">
                    <div className="dashboard-welcome">
                        <div>
                            <h2>Overview</h2>
                            <p>A quick look at your school activity.</p>
                        </div>
                    </div>

                    <div className="stats-grid">
                        <div className="stat-card">
                            <span className="stat-icon">ST</span>
                            <div>
                                <h5>Total Students</h5>
                                <h2>250</h2>
                                <p>Active learners</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <span className="stat-icon">TC</span>
                            <div>
                                <h5>Total Teachers</h5>
                                <h2>15</h2>
                                <p>Teaching staff</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <span className="stat-icon">CR</span>
                            <div>
                                <h5>Total Courses</h5>
                                <h2>12</h2>
                                <p>Available courses</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <span className="stat-icon">BT</span>
                            <div>
                                <h5>Total Batches</h5>
                                <h2>18</h2>
                                <p>Current batches</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

        </div>
    );

}

export default AdminDashboard;