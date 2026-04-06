import { useState } from "react";
import "./StudentManager.css";

const initialStudents = [
  { id: "S001", name: "Arjun Sharma", course: "Computer Science" },
  { id: "S002", name: "Priya Mehta", course: "Data Science" },
  { id: "S003", name: "Rahul Verma", course: "Electrical Engineering" },
  { id: "S004", name: "Sneha Iyer", course: "Biotechnology" },
  { id: "S005", name: "Karan Nair", course: "Mechanical Engineering" },
];

export default function StudentManager() {
  const [students, setStudents] = useState(initialStudents);
  const [newStudent, setNewStudent] = useState({ id: "", name: "", course: "" });
  const [error, setError] = useState("");
  const [addedRow, setAddedRow] = useState(null);

  const handleChange = (e) => {
    setNewStudent({ ...newStudent, [e.target.name]: e.target.value });
    setError("");
  };

  const handleAdd = () => {
    if (!newStudent.id.trim() || !newStudent.name.trim() || !newStudent.course.trim()) {
      setError("⚠ All fields are required.");
      return;
    }
    if (students.some((s) => s.id === newStudent.id.trim())) {
      setError("⚠ Student ID already exists.");
      return;
    }
    const added = { ...newStudent };
    setStudents([...students, added]);
    setAddedRow(added.id);
    setNewStudent({ id: "", name: "", course: "" });
    setTimeout(() => setAddedRow(null), 1200);
  };

  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="page">
      {/* Header */}
      <div className="header">
        <div className="logo">🎓</div>
        <div>
          <h1 className="title">Student Manager</h1>
          <p className="subtitle">Academic Portal — Student Registry</p>
        </div>
        <div className="badge">{students.length} Enrolled</div>
      </div>

      {/* Add Student Form */}
      <div className="card">
        <h2 className="card-title">Add New Student</h2>
        <div className="form-row">
          <div className="field-group">
            <label className="label">Student ID</label>
            <input
              name="id"
              value={newStudent.id}
              onChange={handleChange}
              placeholder="e.g. S006"
              className="input"
            />
          </div>
          <div className="field-group">
            <label className="label">Full Name</label>
            <input
              name="name"
              value={newStudent.name}
              onChange={handleChange}
              placeholder="e.g. Ananya Gupta"
              className="input"
            />
          </div>
          <div className="field-group">
            <label className="label">Course</label>
            <input
              name="course"
              value={newStudent.course}
              onChange={handleChange}
              placeholder="e.g. Civil Engineering"
              className="input"
            />
          </div>
          <div className="field-group">
            <label className="label">&nbsp;</label>
            <button onClick={handleAdd} className="add-btn">
              + Add Student
            </button>
          </div>
        </div>
        {error && <p className="error">{error}</p>}
      </div>

      {/* Student Table */}
      <div className="card">
        <h2 className="card-title">Student List</h2>
        {students.length === 0 ? (
          <div className="empty">
            <span className="empty-icon">📭</span>
            <p className="empty-text">No students available</p>
            <p className="empty-hint">Add a student above to get started.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  {["#", "Student ID", "Full Name", "Course", "Action"].map((h) => (
                    <th key={h} className="th">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.map((s, idx) => (
                  <tr
                    key={s.id}
                    className={`tr ${addedRow === s.id ? "highlight" : idx % 2 === 0 ? "even" : "odd"}`}
                  >
                    <td className="td-center">{idx + 1}</td>
                    <td className="td-code">{s.id}</td>
                    <td className="td">{s.name}</td>
                    <td className="td">
                      <span className="course-pill">{s.course}</span>
                    </td>
                    <td className="td-center">
                      <button
                        onClick={() => handleDelete(s.id)}
                        className="delete-btn"
                      >
                        🗑 Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="footer">
        Built with React Hooks · useState · Academic Portal Demo
      </p>
    </div>
  );
}
