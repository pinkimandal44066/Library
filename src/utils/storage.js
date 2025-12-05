// src/utils/storage.js

const STUDENTS_KEY = "library_students";
const SEATS_KEY = "library_seats";
const BOOKS_KEY = "library_books";
const TX_KEY = "library_transactions";
const ENQUIRY_KEY = "library_enquiries";

/**
 * @typedef {{id: string, name: string, email: string, regNo: string, seatNo?: number}} Student
 * @typedef {{seatNo: number, isBooked: boolean, studentRegNo?: string}} Seat
 * @typedef {{id: string, title: string, author: string, category: string, isbn: string, totalCopies: number, availableCopies: number, shelf?: string, createdAt: string}} Book
 * @typedef {{id: string, regNo: string, bookId: string, issueDate: string, dueDate: string, returnDate?: string | null, status: "issued" | "returned"}} Transaction
 */

// ---------- Students ----------
export function getStudents() {
  const raw = localStorage.getItem(STUDENTS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveStudents(students) {
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
}

// ---------- Seats ----------
export function getSeats() {
  const raw = localStorage.getItem(SEATS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveSeats(seats) {
  localStorage.setItem(SEATS_KEY, JSON.stringify(seats));
}

/**
 * Initialize seats if empty. Default 50 seats.
 * @param {number} total
 */
export function initSeatsIfEmpty(total = 50) {
  let seats = getSeats();
  if (seats.length === 0) {
    seats = Array.from({ length: total }, (_, i) => ({
      seatNo: i + 1,
      isBooked: false,
      studentRegNo: undefined,
    }));
    saveSeats(seats);
  }
  return seats;
}

// ---------- Books ----------
export function getBooks() {
  const raw = localStorage.getItem(BOOKS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveBooks(books) {
  localStorage.setItem(BOOKS_KEY, JSON.stringify(books));
}

// ---------- Transactions (Issue / Return) ----------
export function getTransactions() {
  const raw = localStorage.getItem(TX_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveTransactions(transactions) {
  localStorage.setItem(TX_KEY, JSON.stringify(transactions));
}

// ENQUIRY_KEY

export function getEnquiries() {
  const raw = localStorage.getItem(ENQUIRY_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveEnquiries(list) {
  localStorage.setItem(ENQUIRY_KEY, JSON.stringify(list));
}