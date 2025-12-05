// src/pages/AdminDashboard.jsx
import { useEffect, useState } from "react";
import {
  getStudents,
  saveStudents,
  initSeatsIfEmpty,
  saveSeats,
  getSeats,
  getBooks,
  saveBooks,
  getTransactions,
  saveTransactions,
} from "../utils/storage";
import { Link } from "react-router-dom";

function StatCard({ label, value, highlight }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-3 md:p-4 border text-xs md:text-sm shadow-xl backdrop-blur-xl transition-transform duration-300 hover:-translate-y-0.5
      ${
        highlight
          ? "bg-emerald-500/10 border-emerald-400/70 text-emerald-100 shadow-[0_0_30px_rgba(16,185,129,0.4)]"
          : "bg-slate-900/70 border-slate-700/80"
      }`}
    >
      <div className="absolute -top-6 -right-4 w-16 h-16 bg-emerald-400/20 rounded-full blur-2xl" />
      <p className="mb-1 text-[11px] uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="text-lg md:text-2xl font-bold">{value}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const [students, setStudents] = useState([]);
  const [seats, setSeats] = useState([]);
  const [books, setBooks] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const [form, setForm] = useState({ name: "", email: "" });
  const [selectedReg, setSelectedReg] = useState(null);

  const [activeTab, setActiveTab] = useState("students");

  // Books form
  const [bookForm, setBookForm] = useState({
    title: "",
    author: "",
    category: "",
    isbn: "",
    totalCopies: "1",
    shelf: "",
  });

  // Issue/Return
  const [issueRegNo, setIssueRegNo] = useState("");
  const [issueBookId, setIssueBookId] = useState("");

  useEffect(() => {
    const loadedStudents = getStudents();
    setStudents(loadedStudents);
    const loadedSeats = initSeatsIfEmpty(50); // 50 seats
    setSeats(loadedSeats);
    const loadedBooks = getBooks();
    setBooks(loadedBooks);
    const loadedTx = getTransactions();
    setTransactions(loadedTx);
  }, []);

  // ---------- Student Registration ----------
  const handleRegister = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      alert("Please fill name and email");
      return;
    }

    const regNo = "LIB-" + Date.now();

    const newStudent = {
      id: Date.now().toString(),
      name: form.name.trim(),
      email: form.email.trim(),
      regNo,
      seatNo: undefined,
    };

    const updated = [...students, newStudent];
    setStudents(updated);
    saveStudents(updated);

    setForm({ name: "", email: "" });
    alert(`Student registered. Registration No: ${regNo}`);
  };

  // ---------- Seats ----------
  const handleSeatClick = (seat) => {
    if (!selectedReg) {
      alert("Please select a student first from the list.");
      return;
    }

    const seatsCopy = [...seats];
    const studentsCopy = [...students];

    const seatIndex = seatsCopy.findIndex((s) => s.seatNo === seat.seatNo);

    if (
      seatsCopy[seatIndex].isBooked &&
      seatsCopy[seatIndex].studentRegNo !== selectedReg
    ) {
      alert("This seat is already booked by another student.");
      return;
    }

    const studentIndex = studentsCopy.findIndex(
      (s) => s.regNo === selectedReg
    );
    const student = studentsCopy[studentIndex];

    if (student.seatNo) {
      const oldSeatIndex = seatsCopy.findIndex(
        (s) => s.seatNo === student.seatNo
      );
      if (oldSeatIndex !== -1) {
        seatsCopy[oldSeatIndex] = {
          ...seatsCopy[oldSeatIndex],
          isBooked: false,
          studentRegNo: undefined,
        };
      }
    }

    if (
      seat.isBooked &&
      seat.studentRegNo === selectedReg &&
      student.seatNo === seat.seatNo
    ) {
      seatsCopy[seatIndex] = {
        ...seatsCopy[seatIndex],
        isBooked: false,
        studentRegNo: undefined,
      };
      studentsCopy[studentIndex] = {
        ...student,
        seatNo: undefined,
      };
    } else {
      seatsCopy[seatIndex] = {
        ...seatsCopy[seatIndex],
        isBooked: true,
        studentRegNo: selectedReg,
      };
      studentsCopy[studentIndex] = {
        ...student,
        seatNo: seat.seatNo,
      };
    }

    setSeats(seatsCopy);
    setStudents(studentsCopy);
    saveSeats(seatsCopy);
    saveStudents(studentsCopy);
  };

  // ---------- Books Management ----------
  const handleAddBook = (e) => {
    e.preventDefault();
    if (!bookForm.title.trim() || !bookForm.author.trim()) {
      alert("Please fill title & author");
      return;
    }

    const copies = parseInt(bookForm.totalCopies || "1", 10);
    if (Number.isNaN(copies) || copies <= 0) {
      alert("Total copies must be a positive number");
      return;
    }

    const newBook = {
      id: "BOOK-" + Date.now(),
      title: bookForm.title.trim(),
      author: bookForm.author.trim(),
      category: bookForm.category.trim() || "General",
      isbn: bookForm.isbn.trim(),
      totalCopies: copies,
      availableCopies: copies,
      shelf: bookForm.shelf.trim(),
      createdAt: new Date().toISOString(),
    };

    const updated = [...books, newBook];
    setBooks(updated);
    saveBooks(updated);

    setBookForm({
      title: "",
      author: "",
      category: "",
      isbn: "",
      totalCopies: "1",
      shelf: "",
    });
  };

  const handleDeleteBook = (book) => {
    // only allow delete if no transaction exists for this book
    const used = transactions.some((tx) => tx.bookId === book.id);
    if (used) {
      alert("Cannot delete book – it has issue/return history.");
      return;
    }
    const updated = books.filter((b) => b.id !== book.id);
    setBooks(updated);
    saveBooks(updated);
  };

  // ---------- Issue / Return ----------
  const handleIssueBook = (e) => {
    e.preventDefault();
    if (!issueRegNo || !issueBookId) {
      alert("Select student & book first");
      return;
    }

    const student = students.find((s) => s.regNo === issueRegNo);
    const book = books.find((b) => b.id === issueBookId);

    if (!student || !book) {
      alert("Invalid student or book.");
      return;
    }

    if (book.availableCopies <= 0) {
      alert("No available copies left of this book.");
      return;
    }

    const issueDate = new Date();
    const dueDate = new Date();
    dueDate.setDate(issueDate.getDate() + 7); // 7 days

    const tx = {
      id: "TX-" + Date.now(),
      regNo: student.regNo,
      bookId: book.id,
      issueDate: issueDate.toISOString(),
      dueDate: dueDate.toISOString(),
      returnDate: null,
      status: "issued",
    };

    const updatedTx = [tx, ...transactions];
    setTransactions(updatedTx);
    saveTransactions(updatedTx);

    const updatedBooks = books.map((b) =>
      b.id === book.id
        ? { ...b, availableCopies: b.availableCopies - 1 }
        : b
    );
    setBooks(updatedBooks);
    saveBooks(updatedBooks);

    alert(`Book issued to ${student.name}`);
  };

  const handleReturnBook = (tx) => {
    if (tx.status === "returned") return;

    const now = new Date().toISOString();

    const updatedTx = transactions.map((t) =>
      t.id === tx.id ? { ...t, status: "returned", returnDate: now } : t
    );
    setTransactions(updatedTx);
    saveTransactions(updatedTx);

    const updatedBooks = books.map((b) =>
      b.id === tx.bookId
        ? { ...b, availableCopies: b.availableCopies + 1 }
        : b
    );
    setBooks(updatedBooks);
    saveBooks(updatedBooks);
  };

  // ---------- Helpers ----------
  const totalSeats = seats.length;
  const bookedSeats = seats.filter((s) => s.isBooked).length;
  const freeSeats = totalSeats - bookedSeats;
  const totalBooks = books.length;
  const issuedCount = transactions.filter((t) => t.status === "issued").length;

  const findStudentName = (regNo) => {
    const s = students.find((st) => st.regNo === regNo);
    return s ? s.name : regNo;
  };

  const findBookTitle = (bookId) => {
    const b = books.find((bk) => bk.id === bookId);
    return b ? b.title : bookId;
  };

  const recentTransactions = transactions.slice(0, 6);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-56 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900/80 border-r border-slate-800/80 p-5 gap-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-emerald-400 mb-2">
             Library
          </p>
          <h1 className="text-lg font-semibold tracking-tight">
            Admin Console
          </h1>
        </div>
        <nav className="space-y-2 text-xs">
          <p className="text-slate-400/80 mb-1">Sections</p>
          <button
            className={`w-full text-left px-3 py-2 rounded-xl border transition ${
              activeTab === "students"
                ? "bg-emerald-500/10 border-emerald-400/60 text-emerald-100 shadow-[0_0_18px_rgba(16,185,129,0.5)]"
                : "bg-slate-900/60 border-slate-700 text-slate-300/90 hover:border-emerald-400/40"
            }`}
            onClick={() => setActiveTab("students")}
          >
            Students & Seats
          </button>
          <button
            className={`w-full text-left px-3 py-2 rounded-xl border transition ${
              activeTab === "books"
                ? "bg-indigo-500/10 border-indigo-400/60 text-indigo-100 shadow-[0_0_18px_rgba(129,140,248,0.6)]"
                : "bg-slate-900/60 border-slate-700 text-slate-300/90 hover:border-indigo-400/40"
            }`}
            onClick={() => setActiveTab("books")}
          >
            Books Catalogue
          </button>
          <button
            className={`w-full text-left px-3 py-2 rounded-xl border transition ${
              activeTab === "issue"
                ? "bg-fuchsia-500/10 border-fuchsia-400/60 text-fuchsia-100 shadow-[0_0_18px_rgba(232,121,249,0.6)]"
                : "bg-slate-900/60 border-slate-700 text-slate-300/90 hover:border-fuchsia-400/40"
            }`}
            onClick={() => setActiveTab("issue")}
          >
            Issue / Return
          </button>

          <p className="text-slate-500/80 mt-4 text-[10px]">
            All data stored locally in your browser.
          </p>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-5 md:p-7 lg:p-8">
        {/* Top bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
              Library Dashboard
            </h2>
            <p className="text-xs md:text-sm text-slate-300 mt-1">
              Manage students, seats, books and issue/return – all in one 
              glass panel.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-[11px] md:text-xs px-3 py-2 rounded-full border border-slate-700 hover:border-emerald-400 hover:text-emerald-300 transition"
            >
              ⬅ Back to Role Select
            </Link>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-400 flex items-center justify-center text-[11px] font-semibold shadow-[0_0_20px_rgba(34,197,94,0.9)]">
              A
            </div>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <StatCard label="Total Students" value={students.length} />
          <StatCard label="Total Seats" value={totalSeats} />
          <StatCard label="Total Books" value={totalBooks} />
          <StatCard label="Books Issued" value={issuedCount} highlight />
        </div>

        {/* Tabs small bar for mobile */}
        <div className="md:hidden flex gap-2 mb-4 text-[11px]">
          <button
            onClick={() => setActiveTab("students")}
            className={`px-3 py-1.5 rounded-full border ${
              activeTab === "students"
                ? "bg-emerald-500/20 border-emerald-400 text-emerald-100"
                : "bg-slate-900/70 border-slate-700 text-slate-300"
            }`}
          >
            Students
          </button>
          <button
            onClick={() => setActiveTab("books")}
            className={`px-3 py-1.5 rounded-full border ${
              activeTab === "books"
                ? "bg-indigo-500/20 border-indigo-400 text-indigo-100"
                : "bg-slate-900/70 border-slate-700 text-slate-300"
            }`}
          >
            Books
          </button>
          <button
            onClick={() => setActiveTab("issue")}
            className={`px-3 py-1.5 rounded-full border ${
              activeTab === "issue"
                ? "bg-fuchsia-500/20 border-fuchsia-400 text-fuchsia-100"
                : "bg-slate-900/70 border-slate-700 text-slate-300"
            }`}
          >
            Issue / Return
          </button>
        </div>

        {/* Main panels by tab */}
        {activeTab === "students" && (
          <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] gap-5">
            {/* Left side: registration + list */}
            <section className="space-y-4">
              {/* Registration */}
              <div className="relative overflow-hidden rounded-3xl bg-slate-900/70 border border-slate-700/80 shadow-[0_0_40px_rgba(15,23,42,0.9)] p-5 md:p-6">
                <div className="absolute -top-8 -right-6 w-32 h-32 bg-emerald-400/20 rounded-full blur-2xl" />
                <h3 className="relative text-sm md:text-base font-semibold mb-4">
                  Student Registration
                </h3>
                <form
                  onSubmit={handleRegister}
                  className="relative space-y-3 text-xs md:text-sm"
                >
                  <div className="grid md:grid-cols-2 gap-3">
                    <div>
                      <label className="block mb-1 text-[11px] text-slate-300">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, name: e.target.value }))
                        }
                        placeholder="Enter full name"
                        className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/70 focus:border-emerald-400 transition"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-[11px] text-slate-300">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, email: e.target.value }))
                        }
                        placeholder="name@example.com"
                        className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/70 focus:border-emerald-400 transition"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-500 text-xs md:text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(16,185,129,0.8)] hover:shadow-[0_0_35px_rgba(34,211,238,0.9)] hover:-translate-y-0.5 transition-all"
                  >
                    Register Student
                  </button>
                </form>
              </div>

              {/* Students list */}
              <div className="rounded-3xl bg-slate-900/70 border border-slate-700/80 shadow-[0_0_30px_rgba(15,23,42,0.9)] p-4 md:p-5 max-h-80 overflow-auto">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-sm md:text-base font-semibold">
                    Registered Students
                  </h3>
                  <span className="text-[11px] text-slate-400">
                    Tap to select for seat
                  </span>
                </div>
                {students.length === 0 ? (
                  <p className="text-xs text-slate-400">
                    No students yet. Use the registration form above.
                  </p>
                ) : (
                  <ul className="space-y-2 text-xs md:text-sm">
                    {students.map((s) => (
                      <li
                        key={s.id}
                        onClick={() => setSelectedReg(s.regNo)}
                        className={`p-2.5 rounded-2xl border cursor-pointer flex justify-between items-center transition-all ${
                          selectedReg === s.regNo
                            ? "bg-emerald-500/10 border-emerald-400/70 shadow-[0_0_22px_rgba(16,185,129,0.7)]"
                            : "bg-slate-950/60 border-slate-700 hover:border-emerald-400/60 hover:-translate-y-0.5"
                        }`}
                      >
                        <div>
                          <p className="font-medium text-xs md:text-sm">
                            {s.name}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {s.regNo} • {s.email}
                          </p>
                        </div>
                        <div className="text-[11px] text-right">
                          <p
                            className={
                              s.seatNo
                                ? "text-emerald-300 font-semibold"
                                : "text-slate-400"
                            }
                          >
                            {s.seatNo ? `Seat ${s.seatNo}` : "No seat"}
                          </p>
                          {selectedReg === s.regNo && (
                            <p className="text-emerald-300 mt-0.5">Selected</p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>

            {/* Right side: seats grid */}
            <section className="rounded-3xl bg-slate-900/70 border border-slate-700/80 shadow-[0_0_40px_rgba(15,23,42,0.9)] p-5 md:p-6 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="text-sm md:text-base font-semibold">
                    Seat Availability (50)
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Green = Free • Red = Booked • Aqua = Selected student
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2 text-[10px] md:text-xs flex-1">
                {seats.map((seat) => {
                  const isSelectedStudentSeat =
                    selectedReg && seat.studentRegNo === selectedReg;
                  return (
                    <button
                      key={seat.seatNo}
                      onClick={() => handleSeatClick(seat)}
                      className={`aspect-square rounded-xl flex flex-col items-center justify-center border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                        seat.isBooked
                          ? isSelectedStudentSeat
                            ? "bg-cyan-400 border-cyan-200 text-slate-950 shadow-[0_0_22px_rgba(34,211,238,0.9)]"
                            : "bg-red-500/85 border-red-300 text-slate-950 shadow-[0_0_18px_rgba(239,68,68,0.8)]"
                          : "bg-slate-950/80 border-slate-700 hover:border-emerald-400 hover:shadow-[0_0_16px_rgba(16,185,129,0.7)]"
                      }`}
                    >
                      <span>Seat</span>
                      <span className="font-bold text-xs md:text-sm">
                        {seat.seatNo}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-[11px] text-slate-400">
                Tip: select a student from the left panel, then tap a seat here
                to assign or unassign.
              </p>
            </section>
          </div>
        )}

        {activeTab === "books" && (
          <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] gap-5">
            {/* Add book */}
            <section className="relative overflow-hidden rounded-3xl bg-slate-900/70 border border-slate-700/80 shadow-[0_0_40px_rgba(15,23,42,0.9)] p-5 md:p-6">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/25 rounded-full blur-3xl" />
              <h3 className="relative text-sm md:text-base font-semibold mb-4">
                Add New Book
              </h3>
              <form
                onSubmit={handleAddBook}
                className="relative space-y-3 text-xs md:text-sm"
              >
                <div className="grid md:grid-cols-2 gap-3">
                  <div>
                    <label className="block mb-1 text-[11px] text-slate-300">
                      Title
                    </label>
                    <input
                      type="text"
                      value={bookForm.title}
                      onChange={(e) =>
                        setBookForm((f) => ({ ...f, title: e.target.value }))
                      }
                      placeholder="Book title"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-[11px] text-slate-300">
                      Author
                    </label>
                    <input
                      type="text"
                      value={bookForm.author}
                      onChange={(e) =>
                        setBookForm((f) => ({ ...f, author: e.target.value }))
                      }
                      placeholder="Author name"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-3">
                  <div>
                    <label className="block mb-1 text-[11px] text-slate-300">
                      Category
                    </label>
                    <input
                      type="text"
                      value={bookForm.category}
                      onChange={(e) =>
                        setBookForm((f) => ({ ...f, category: e.target.value }))
                      }
                      placeholder="e.g. Programming"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-[11px] text-slate-300">
                      ISBN
                    </label>
                    <input
                      type="text"
                      value={bookForm.isbn}
                      onChange={(e) =>
                        setBookForm((f) => ({ ...f, isbn: e.target.value }))
                      }
                      placeholder="Optional"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-[11px] text-slate-300">
                      Copies
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={bookForm.totalCopies}
                      onChange={(e) =>
                        setBookForm((f) => ({
                          ...f,
                          totalCopies: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-1 text-[11px] text-slate-300">
                    Shelf / Location
                  </label>
                  <input
                    type="text"
                    value={bookForm.shelf}
                    onChange={(e) =>
                      setBookForm((f) => ({ ...f, shelf: e.target.value }))
                    }
                    placeholder="e.g. Rack A3"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500 text-xs md:text-sm font-semibold shadow-[0_0_25px_rgba(129,140,248,0.9)] hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(244,114,182,0.9)] transition-all"
                >
                  Add Book to Catalogue
                </button>
              </form>
            </section>

            {/* Books list */}
            <section className="rounded-3xl bg-slate-900/70 border border-slate-700/80 shadow-[0_0_35px_rgba(15,23,42,0.9)] p-4 md:p-5 max-h-[28rem] overflow-auto">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm md:text-base font-semibold">
                  Books Catalogue
                </h3>
                <span className="text-[11px] text-slate-400">
                  Total {books.length} book(s)
                </span>
              </div>
              {books.length === 0 ? (
                <p className="text-xs text-slate-400">
                  No books yet. Use the form on the left to add.
                </p>
              ) : (
                <ul className="space-y-2 text-xs md:text-sm">
                  {books.map((b) => (
                    <li
                      key={b.id}
                      className="p-2.5 rounded-2xl border border-slate-700 bg-slate-950/60 flex justify-between items-center gap-3"
                    >
                      <div>
                        <p className="font-medium">{b.title}</p>
                        <p className="text-[11px] text-slate-400">
                          {b.author} • {b.category}{" "}
                          {b.isbn && <>• ISBN {b.isbn}</>}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Copies: {b.availableCopies}/{b.totalCopies}{" "}
                          {b.shelf && <>• Shelf {b.shelf}</>}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDeleteBook(b)}
                        className="text-[10px] px-2 py-1 rounded-full border border-red-400/70 text-red-300 hover:bg-red-500/10 transition"
                      >
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}

        {activeTab === "issue" && (
          <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] gap-5">
            {/* Issue form */}
            <section className="relative overflow-hidden rounded-3xl bg-slate-900/70 border border-slate-700/80 shadow-[0_0_40px_rgba(15,23,42,0.9)] p-5 md:p-6">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-fuchsia-500/25 rounded-full blur-3xl" />
              <h3 className="relative text-sm md:text-base font-semibold mb-4">
                Issue Book to Student
              </h3>
              <form
                onSubmit={handleIssueBook}
                className="relative space-y-4 text-xs md:text-sm"
              >
                <div>
                  <label className="block mb-1 text-[11px] text-slate-300">
                    Select Student (Registration No)
                  </label>
                  <select
                    value={issueRegNo}
                    onChange={(e) => setIssueRegNo(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-500/70"
                  >
                    <option value="">-- choose student --</option>
                    {students.map((s) => (
                      <option key={s.id} value={s.regNo}>
                        {s.name} ({s.regNo})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block mb-1 text-[11px] text-slate-300">
                    Select Book
                  </label>
                  <select
                    value={issueBookId}
                    onChange={(e) => setIssueBookId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-500/70"
                  >
                    <option value="">-- choose book --</option>
                    {books
                      .filter((b) => b.availableCopies > 0)
                      .map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.title} ({b.availableCopies}/{b.totalCopies})
                        </option>
                      ))}
                  </select>
                  {books.length === 0 && (
                    <p className="text-[11px] text-slate-400 mt-1">
                      No books yet. Add some in Books tab.
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full mt-1 py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 text-xs md:text-sm font-semibold shadow-[0_0_25px_rgba(236,72,153,0.9)] hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(129,140,248,0.9)] transition-all"
                >
                  Issue Book
                </button>
              </form>
            </section>

            {/* Recent transactions */}
            <section className="rounded-3xl bg-slate-900/70 border border-slate-700/80 shadow-[0_0_35px_rgba(15,23,42,0.9)] p-4 md:p-5 max-h-[28rem] overflow-auto text-xs md:text-sm">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm md:text-base font-semibold">
                  Recent Issue / Return
                </h3>
                <span className="text-[11px] text-slate-400">
                  Showing latest {recentTransactions.length}
                </span>
              </div>
              {recentTransactions.length === 0 ? (
                <p className="text-xs text-slate-400">
                  No transactions yet. Issue a book from the left panel.
                </p>
              ) : (
                <ul className="space-y-2">
                  {recentTransactions.map((tx) => {
                    const stuName = findStudentName(tx.regNo);
                    const bookTitle = findBookTitle(tx.bookId);
                    const isIssued = tx.status === "issued";
                    return (
                      <li
                        key={tx.id}
                        className="p-2.5 rounded-2xl border border-slate-700 bg-slate-950/60 flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="font-medium">
                            {bookTitle}{" "}
                            <span className="text-[11px] text-slate-400">
                              to {stuName}
                            </span>
                          </p>
                          <p className="text-[11px] text-slate-400">
                            Status:{" "}
                            <span
                              className={
                                isIssued
                                  ? "text-yellow-300"
                                  : "text-emerald-300"
                              }
                            >
                              {isIssued ? "Issued" : "Returned"}
                            </span>{" "}
                            • Issue: {new Date(tx.issueDate).toLocaleDateString()}
                            {"  "}
                            • Due: {new Date(tx.dueDate).toLocaleDateString()}
                            {tx.returnDate && (
                              <>
                                {" "}
                                • Return:{" "}
                                {new Date(tx.returnDate).toLocaleDateString()}
                              </>
                            )}
                          </p>
                        </div>
                        {isIssued && (
                          <button
                            onClick={() => handleReturnBook(tx)}
                            className="text-[10px] px-2 py-1 rounded-full border border-emerald-400/70 text-emerald-200 hover:bg-emerald-500/10 transition"
                          >
                            Mark Returned
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
