import { useEffect, useState } from "react";
import axios from "axios";

function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", grade: "", number: "" });
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5000/api/students";

  const fetchStudents = async () => {
    const res = await axios.get(API);
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async () => {
    if (editId) {
      await axios.put(`${API}/${editId}`, form);
    } else {
      await axios.post(API, form);
    }
    setForm({ name: "", grade: "", number: "" });
    setEditId(null);
    fetchStudents();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchStudents();
  };

  const handleEdit = (student) => {
    setForm(student);
    setEditId(student._id);
  };

  return (
    <div>
      <h2>Students</h2>

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Grade"
        value={form.grade}
        onChange={(e) => setForm({ ...form, grade: e.target.value })}
      />

      <input
        placeholder="Student Number"
        value={form.number}
        onChange={(e) => setForm({ ...form, number: e.target.value })}
      />

      <button onClick={handleSubmit}>
        {editId ? "Update Student" : "Add Student"}
      </button>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Grade</th>
            <th>Student Number</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.grade}</td>
              <td>{s.number}</td>
              <td>
                <button onClick={() => handleEdit(s)}>Edit</button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(s._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Students;
