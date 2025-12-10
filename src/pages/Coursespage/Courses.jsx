import "./courses.css";
import { Link } from "react-router-dom"; 

export default function CoursesPage() {
  const coursesList = [
    { id: 1, title: "Web Development", instructor: "Dr. Ali Khan", description: "Learn HTML, CSS, JavaScript and React." },
    { id: 2, title: "Artificial Intelligence", instructor: "Dr. Anam Iqbal", description: "Understand AI and Machine Learning." },
    { id: 3, title: "Data Science", instructor: "Prof. Ahmed Raza", description: "Python, Pandas, NumPy and ML models." }
  ];

  return (
    <div className="course-container">
      {coursesList.map((course) => (
        <div key={course.id} className="course-card">
          <h2>{course.title}</h2>
          <p><strong>Instructor:</strong> {course.instructor}</p>
          <p className="desc">{course.description}</p>

          {/* FIXED LINK */}
          <button className="details-btn">
            <Link to={`/coursedetail/${course.id}`}>View Details</Link>
          </button>
        </div>
      ))}
    </div>
  );
}
