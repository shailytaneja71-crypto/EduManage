import { useState } from 'react';
import API from '../../api/axios';
import { useNavigate } from 'react-router-dom';

function AddCourse() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: '',
        description: '',
        duration: '',
        fees: ''
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await API.post('courses/', form);

            alert('Course added successfully!');

            navigate('/admin/courses');

        }
        catch (error) {

            console.log(error.response?.data);

            alert('Unable to add course');

        }

    };

    return (

        <div className="container mt-5">

            <h2>Add New Course</h2>

            <form onSubmit={handleSubmit}>

                <input
                    className="form-control mb-3"
                    name="name"
                    placeholder="Course Name"
                    onChange={handleChange}
                    required
                />

                <textarea
                    className="form-control mb-3"
                    name="description"
                    placeholder="Course Description"
                    onChange={handleChange}
                    required
                />

                <input
                    className="form-control mb-3"
                    name="duration"
                    placeholder="Course Duration"
                    onChange={handleChange}
                    required
                />

                <input
                    className="form-control mb-3"
                    type="number"
                    name="fees"
                    placeholder="Course Fees"
                    onChange={handleChange}
                    required
                />

                <button className="btn btn-success">
                    Save Course
                </button>

            </form>

        </div>

    );

}

export default AddCourse;