// src/pages/StudentPanel.jsx
import { useState } from "react";
import { getStudents, getSeats, getBooks, getTransactions } from "../utils/storage";
import { Link } from "react-router-dom";

export default function StudentPanel() {
  const [regNoInput, setRegNoInput] = useState("");
  const [student, setStudent] = useState(null);
  const [seat, setSeat] = useState(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("id"); // "id" | "books"

  const [booksCache, setBooksCache] = useState(null);
  const [txCache, setTxCache] = useState(null);
  const [bookSearch, setBookSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const allStudents = getStudents();
    const allSeats = getSeats();
    const allBooks = getBooks();
    const allTx = getTransactions();

    setBooksCache(allBooks);
    setTxCache(allTx);

    const found = allStudents.find(
      (s) => s.regNo.toLowerCase() === regNoInput.trim().toLowerCase()
    );

    if (!found) {
      setStudent(null);
      setSeat(null);
      setError("No student found with this registration number.");
      return;
    }
    setError("");
    setStudent(found);

    if (found.seatNo) {
      const stSeat = allSeats.find((s) => s.seatNo === found.seatNo);
      setSeat(stSeat || null);
    } else {
      setSeat(null);
    }
  };

  const books = booksCache ?? getBooks();
  const transactions = txCache ?? getTransactions();

  const myIssued = student
    ? transactions.filter(
        (tx) => tx.regNo === student.regNo && tx.status === "issued"
      )
    : [];

  const filteredBooks = books.filter((b) => {
    if (!bookSearch.trim()) return true;
    const q = bookSearch.toLowerCase();
    return (
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q)
    );
  });

  const findBook = (bookId) => books.find((b) => b.id === bookId);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-8 flex flex-col gap-6">
      {/* Top bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold tracking-tight">
            Student Panel
          </h1>
          <p className="text-xs md:text-sm text-slate-300 mt-1">
            View your ID card, seat and issued books in the neon reading room.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="text-[11px] md:text-xs px-3 py-2 rounded-full border border-slate-700 hover:border-indigo-400 hover:text-indigo-300 transition"
          >
            ⬅ Back to Role Select
          </Link>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center text-[11px] font-semibold shadow-[0_0_20px_rgba(129,140,248,0.9)]">
            S
          </div>
        </div>
      </div>

      {/* Search form */}
      <form
        onSubmit={handleSearch}
        className="max-w-xl w-full rounded-3xl bg-slate-900/80 border border-slate-700/80 shadow-[0_0_35px_rgba(15,23,42,0.9)] p-4 md:p-5 flex flex-col gap-3"
      >
        <label className="text-xs md:text-sm text-slate-300">
          Enter your Registration Number
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="e.g. LIB-1700000000000"
            value={regNoInput}
            onChange={(e) => setRegNoInput(e.target.value)}
            className="flex-1 px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/70 focus:border-indigo-400 transition"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500 text-xs md:text-sm font-semibold shadow-[0_0_25px_rgba(129,140,248,0.9)] hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(244,114,182,0.9)] transition-all"
          >
            View Details
          </button>
        </div>
        {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
      </form>

      {student && (
        <>
          {/* Tabs */}
          <div className="flex gap-2 text-[11px] mb-2">
            <button
              onClick={() => setActiveTab("id")}
              className={`px-3 py-1.5 rounded-full border ${
                activeTab === "id"
                  ? "bg-emerald-500/20 border-emerald-400 text-emerald-100"
                  : "bg-slate-900/70 border-slate-700 text-slate-300"
              }`}
            >
              ID Card & Seat
            </button>
            <button
              onClick={() => setActiveTab("books")}
              className={`px-3 py-1.5 rounded-full border ${
                activeTab === "books"
                  ? "bg-indigo-500/20 border-indigo-400 text-indigo-100"
                  : "bg-slate-900/70 border-slate-700 text-slate-300"
              }`}
            >
              My Books & Catalogue
            </button>
          </div>

          {activeTab === "id" && (
            <div className="grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] gap-6">
              {/* ID Card */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 border border-slate-700/80 shadow-[0_0_45px_rgba(15,23,42,0.95)] p-5 md:p-6">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/25 rounded-full blur-2xl" />
                <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl" />

                <div className="relative flex items-center justify-between mb-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-slate-300">
                      Digital Library
                    </p>
                    <h2 className="text-lg md:text-xl font-semibold">
                      Student ID Card
                    </h2>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-slate-900/80 border border-slate-600 flex items-center justify-center text-[10px] text-slate-200">
                    LIB
                  </div>
                </div>

                <div className="relative mt-4 flex flex-col md:flex-row gap-4 md:gap-6 items-center md:items-start">
                  {/* Avatar circle */}
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-400 flex items-center justify-center text-2xl font-bold shadow-[0_0_25px_rgba(16,185,129,0.9)]">
                    {student.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="flex-1 space-y-1 text-xs md:text-sm">
                    <p className="text-slate-300">Name</p>
                    <p className="font-semibold text-base md:text-lg">
                      {student.name}
                    </p>

                    <p className="text-slate-300 mt-2">Registration No</p>
                    <p className="font-mono text-sm md:text-base">
                      {student.regNo}
                    </p>

                    <p className="text-slate-300 mt-2">Email</p>
                    <p className="text-xs md:text-sm break-all">
                      {student.email}
                    </p>

                    <p className="text-slate-300 mt-2">Seat</p>
                    <p
                      className={`text-sm md:text-base font-semibold ${
                        seat ? "text-emerald-300" : "text-yellow-300"
                      }`}
                    >
                      {seat ? `Seat ${seat.seatNo}` : "No seat assigned yet"}
                    </p>
                  </div>
                </div>

                <div className="relative mt-5 flex justify-between items-center text-[10px] md:text-[11px] text-slate-300">
                  <p>Valid for reading room access only.</p>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-3 py-1 rounded-full border border-slate-600 hover:border-emerald-400 hover:text-emerald-300 transition"
                  >
                    Print ID
                  </button>
                </div>
              </div>

              {/* Side Info */}
              <div className="rounded-3xl bg-slate-900/80 border border-slate-700/80 shadow-[0_0_35px_rgba(15,23,42,0.9)] p-4 md:p-5 text-xs md:text-sm space-y-3">
                <h3 className="font-semibold text-sm md:text-base">
                  Reading Room Instructions
                </h3>
                <ul className="list-disc pl-4 space-y-1 text-slate-300">
                  <li>Carry your student ID when entering the library.</li>
                  <li>Keep your phone on silent mode inside the reading room.</li>
                  <li>
                    If you do not have a seat, contact the librarian or admin for
                    booking.
                  </li>
                  <li>Food and drinks are not allowed at the study desk.</li>
                  <li>Maintain silence to help others focus on their studies.</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === "books" && (
            <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] gap-5">
              {/* My issued books */}
              <section className="rounded-3xl bg-slate-900/80 border border-slate-700/80 shadow-[0_0_35px_rgba(15,23,42,0.9)] p-4 md:p-5 text-xs md:text-sm max-h-[26rem] overflow-auto">
                <h3 className="font-semibold text-sm md:text-base mb-3">
                  My Issued Books
                </h3>
                {myIssued.length === 0 ? (
                  <p className="text-xs text-slate-400">
                    You have no active issued books.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {myIssued.map((tx) => {
                      const book = findBook(tx.bookId);
                      return (
                        <li
                          key={tx.id}
                          className="p-2.5 rounded-2xl border border-slate-700 bg-slate-950/60"
                        >
                          <p className="font-medium">
                            {book ? book.title : tx.bookId}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            Issue:{" "}
                            {new Date(tx.issueDate).toLocaleDateString()} • Due:{" "}
                            {new Date(tx.dueDate).toLocaleDateString()}
                          </p>
                          {book && (
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              {book.author} • {book.category}
                            </p>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>

              {/* Catalogue */}
              <section className="rounded-3xl bg-slate-900/80 border border-slate-700/80 shadow-[0_0_35px_rgba(15,23,42,0.9)] p-4 md:p-5 text-xs md:text-sm max-h-[26rem] overflow-auto">
                <div className="flex flex-col gap-2 mb-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-sm md:text-base">
                      Library Catalogue
                    </h3>
                    <span className="text-[11px] text-slate-400">
                      Total {books.length} book(s)
                    </span>
                  </div>
                  <input
                    type="text"
                    value={bookSearch}
                    onChange={(e) => setBookSearch(e.target.value)}
                    placeholder="Search by title, author or category..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-[11px] focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
                  />
                </div>
                {books.length === 0 ? (
                  <p className="text-xs text-slate-400">
                    No books added yet. Contact library admin.
                  </p>
                ) : filteredBooks.length === 0 ? (
                  <p className="text-xs text-slate-400">
                    No books match your search.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {filteredBooks.map((b) => (
                      <li
                        key={b.id}
                        className="p-2.5 rounded-2xl border border-slate-700 bg-slate-950/60"
                      >
                        <p className="font-medium">{b.title}</p>
                        <p className="text-[11px] text-slate-400">
                          {b.author} • {b.category}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Copies available: {b.availableCopies}/{b.totalCopies}{" "}
                          {b.shelf && <>• Shelf {b.shelf}</>}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          )}
        </>
      )}
    </div>
  );
}
