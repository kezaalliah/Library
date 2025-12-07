import { useEffect, useState } from "react";
import axios from "axios";

function Borrowings() {
  const [borrowings, setBorrowings] = useState([]);
  const [students, setStudents] = useState([]);
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    studentId: "",
    bookId: "",
    BorrowedDate: "",
  });
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5000/borrowings";

  const fetchData = async () => {
    try {
      const [studentsRes, booksRes, borrowingsRes] = await Promise.all([
        axios.get("http://localhost:5000/api/students"),
        axios.get("http://localhost:5000/books"),
        axios.get(API),
      ]);

      setStudents(studentsRes.data);

      setBooks(booksRes.data);

      setBorrowings(borrowingsRes.data);
      
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async () => {
    if (!form.studentId || !form.bookId) {
      alert("Please select a student and a book");
      return;
    }

    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, form);
      } else {
        await axios.post(API, form);
      }
      setForm({ studentId: "", bookId: "", BorrowedDate: "" });
      setEditId(null);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Error submitting borrowing");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Error deleting borrowing");
    }
  };

  const handleEdit = (b) => {
    setForm({
      studentId: b.studentId._id,
      bookId: b.bookId._id,
      BorrowedDate: b.BorrowedDate
        ? new Date(b.BorrowedDate).toISOString().split("T")[0]
        : "",
    });
    setEditId(b._id);
  };

  return (
    <div>
      <h2>Borrowings</h2>

      <div style={{ marginBottom: "10px" }}>
        <select
          value={form.studentId}
          onChange={(e) => setForm({ ...form, studentId: e.target.value })}
        >
          <option value="">Select Student</option>
          {students.map((s) => (
            <option key={s._id} value={s._id}>
              {s.name}
            </option>
          ))}
        </select>

        <select
          value={form.bookId}
          onChange={(e) => setForm({ ...form, bookId: e.target.value })}
        >
          <option value="">Select Book</option>
          {books.map((b) => (
            <option key={b._id} value={b._id}>
              {b.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={form.BorrowedDate}
          onChange={(e) => setForm({ ...form, BorrowedDate: e.target.value })}
        />

        <button onClick={handleSubmit}>
          {editId ? "Update Borrowing" : "Add Borrowing"}
        </button>
      </div>

      <table className="table" border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Book Title</th>
            <th>Borrow Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {borrowings.map((b) => (
            <tr key={b._id}>
              <td>{b.studentId.name}</td>
              <td>{b.bookId.name}</td>
              <td>
                {b.BorrowedDate
                  ? new Date(b.BorrowedDate).toLocaleDateString()
                  : "-"}
              </td>
              <td>
                <button onClick={() => handleEdit(b)}>Edit</button>
                <button onClick={() => handleDelete(b._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Borrowings;
