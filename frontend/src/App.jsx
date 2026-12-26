import {
    BrowserRouter,
    Routes,
    Route
} from 'react-router-dom';

import Login from './pages/auth/Login';

import AdminDashboard from './pages/admin/AdminDashboard';
import Courses from './pages/admin/Courses';
import AddCourse from './pages/admin/AddCourse';
import Students from './pages/admin/Students';
import Teachers from './pages/admin/Teachers';
import Batches from './pages/admin/Batches';

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Login />} />

                <Route
                    path="/admin"
                    element={<AdminDashboard />}
                />

                <Route
                    path="/admin/courses"
                    element={<Courses />}
                />

                <Route
                    path="/admin/students"
                    element={<Students />}
                />

                <Route
                    path="/admin/teachers"
                    element={<Teachers />}
                />

                <Route
                    path="/admin/batches"
                    element={<Batches />}
                />

                <Route
                    path="/admin/add-course"
                    element={<AddCourse />}
                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;