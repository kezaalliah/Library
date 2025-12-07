import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Students from "./components/students";
import Books from "./components/Books";
import Borrowings from "./components/Borrowing";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <h1>📚 Library System</h1>

        <nav>
          <Link to="/students">
            <button>Students</button>
          </Link>
          <Link to="/books">
            <button>Books</button>
          </Link>
          <Link to="/borrowings">
            <button>Borrowings</button>
          </Link>
        </nav>

        <Routes>
          <Route path="/students" element={<Students />} />
          <Route path="/books" element={<Books />} />
          <Route path="/borrowings" element={<Borrowings />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
