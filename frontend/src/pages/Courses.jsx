import { useEffect, useState } from 'react';
import API from '../../api/axios';

function Courses() {

    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchCourses = async () => {

            try {

                const response = await API.get('courses/');

                setCourses(response.data);

            }
            catch (error) {

                console.log(error);

            }
            finally {

                setLoading(false);

            }

        };

        fetchCourses();

    }, []);

    if (loading) {
        return <h3>Loading courses...</h3>;
    }

    return (

        <div className="container mt-4">

            <h2>Available Courses</h2>

            <div className="row">

                {courses.map((course) => (

                    <div className="col-md-4 mb-3" key={course.id}>

                        <div className="card p-3 shadow-sm">

                            <h4>{course.name}</h4>

                            <p>{course.description}</p>

                            <h5>₹{course.fees}</h5>

                            <p>Duration: {course.duration}</p>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default Courses;