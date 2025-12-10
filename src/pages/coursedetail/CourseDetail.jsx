function CourseDetail() {
  const { id } = useParams();
  const course = coursesList.find((c) => c.id === Number(id));

  if (!course)
    return <h1 className="text-center mt-10 text-xl">Course Not Found</h1>;

  return (
    <div className="p-10 max-w-2xl mx-auto bg-white shadow rounded">
      <h1 className="text-3xl font-bold">{course.title}</h1>
      <p className="text-lg mt-3"><strong>Instructor:</strong> {course.instructor}</p>
      <p className="mt-4 text-gray-700">{course.description}</p>
      <button className="bg-green-600 text-white px-6 py-2 mt-6 rounded">Enroll</button>
    </div>
  );
}

export default CourseDetail;
