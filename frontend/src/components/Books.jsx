import { useEffect, useState } from "react";
import axios from "axios";

function Books() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ name: "", author: "", year: "" });
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5000/books";

  const fetchBooks = async () => {
    const res = await axios.get(API);
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleSubmit = async () => {
    if (editId) {
      await axios.put(`${API}/${editId}`, form);
    } else {
      await axios.post(API, form);
    }
    setForm({ name: "", author: "", year: "" });
    setEditId(null);
    fetchBooks();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchBooks();
  };

  const handleEdit = (book) => {
    setForm(book);
    setEditId(book._id);
  };

  return (
    <div>
      <h2>Books</h2>

      <input
        placeholder="Book Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Author"
        value={form.author}
        onChange={(e) => setForm({ ...form, author: e.target.value })}
      />

      <input
        placeholder="Year"
        value={form.year}
        onChange={(e) => setForm({ ...form, year: e.target.value })}
      />

      <button onClick={handleSubmit}>
        {editId ? "Update Book" : "Add Book"}
      </button>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Author</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {books.map((b) => (
            <tr key={b._id}>
              <td>{b.name}</td>
              <td>{b.author}</td>
              <td>{b.year}</td>
              <td>
                <button onClick={() => handleEdit(b)}>Edit</button>
                <button className="delete-btn" onClick={() => handleDelete(b._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Books;
