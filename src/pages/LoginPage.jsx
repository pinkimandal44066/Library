// import { Link, useNavigate } from "react-router-dom";

// export default function LoginPage() {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
//       {/* Background animated circles */}
//       <div className="pointer-events-none">
//         <div className="absolute -top-24 -left-10 w-64 h-64 bg-emerald-500/25 rounded-full blur-3xl animate-float" />
//         <div className="absolute -bottom-24 -right-6 w-64 h-64 bg-indigo-500/25 rounded-full blur-3xl animate-float" />
//         <div className="absolute top-1/3 -right-10 w-40 h-40 bg-cyan-400/20 rounded-full blur-2xl animate-pulse" />
//       </div>

//       <div className="relative w-full max-w-lg px-8 py-9 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.8)] animate-fadeIn">
//         <div className="flex justify-between items-center mb-6">
//           <div>
//             <p className="text-[10px] uppercase tracking-[0.35em] text-emerald-300 mb-2">
//               Library Management
//             </p>
//             <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
//                Library Control Panel
//             </h1>
//             <p className="mt-1 text-xs md:text-sm text-slate-200/80">
//               Choose a role to continue
//             </p>
//           </div>
//           <div className="w-11 h-11 rounded-2xl bg-slate-900/70 border border-slate-600 flex items-center justify-center text-[11px] text-slate-200">
//             LIB
//           </div>
//         </div>

//         {/* Role cards */}
//         <div className="grid sm:grid-cols-2 gap-4 mt-4">
//           <button
//             onClick={() => navigate("/admin")}
//             className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500/80 via-emerald-400/80 to-cyan-400/80 text-slate-950 py-4 px-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5"
//           >
//             <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_top,_white,transparent_60%)]" />
//             <div className="relative text-left">
//               <p className="text-xs font-semibold tracking-wide uppercase">
//                 Admin
//               </p>
//               <p className="mt-1 text-sm font-semibold">
//                 Library Control & Seats
//               </p>
//               <p className="mt-2 text-[11px] text-slate-900/80">
//                 Register students, manage seats and check availability.
//               </p>
//             </div>
//           </button>

//           <button
//             onClick={() => navigate("/student")}
//             className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500/80 via-purple-500/80 to-fuchsia-500/80 text-slate-50 py-4 px-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5"
//           >
//             <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_top,_white,transparent_60%)]" />
//             <div className="relative text-left">
//               <p className="text-xs font-semibold tracking-wide uppercase">
//                 Student
//               </p>
//               <p className="mt-1 text-sm font-semibold">
//                 View ID & Seat Details
//               </p>
//               <p className="mt-2 text-[11px] text-slate-100/80">
//                 Enter registration number to see your ID card and seat.
//               </p>
//             </div>
//           </button>
//         </div>

//        <Link
//   to="/enquiry"
//   className="text-xs text-cyan-300 hover:text-cyan-200 underline"
// >
//   Need Help? Submit an Enquiry
// </Link>

//       </div>
//     </div>
//   );
// }


// import { Link, useNavigate } from "react-router-dom";

// export default function LoginPage() {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">

//       {/* Background animated circles */}
//       <div className="pointer-events-none">
//         <div className="absolute -top-24 -left-16 w-72 h-72 bg-emerald-500/25 rounded-full blur-3xl animate-float" />
//         <div className="absolute -bottom-24 -right-10 w-72 h-72 bg-indigo-500/25 rounded-full blur-3xl animate-float" />
//         <div className="absolute top-1/3 -right-10 w-40 h-40 bg-cyan-400/20 rounded-full blur-2xl animate-pulse" />
//       </div>

//       <div className="relative w-full max-w-lg px-8 py-9 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.8)] animate-fadeIn">

//         {/* Header */}
//         <div className="flex justify-between items-center mb-8">
//           <div>
//             <p className="text-[10px] uppercase tracking-[0.35em] text-emerald-300 mb-2">
//               Library Management
//             </p>
//             <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
//                Library Control Panel
//             </h1>
//             <p className="mt-1 text-xs md:text-sm text-slate-200/80">
//               Choose a role to continue
//             </p>
//           </div>
//           <div className="w-11 h-11 rounded-2xl bg-slate-900/70 border border-slate-600 flex items-center justify-center text-[11px] text-slate-200">
//             LIB
//           </div>
//         </div>

//         {/* Role Cards */}
//         <div className="grid sm:grid-cols-2 gap-4">
          
//           {/* ADMIN */}
//           <button
//             onClick={() => navigate("/admin")}
//             className="group relative overflow-hidden rounded-2xl bg-gradient-to-br 
//             from-emerald-500/80 via-emerald-400/80 to-cyan-400/80 
//             text-slate-950 py-5 px-4 shadow-xl hover:shadow-2xl 
//             transition-all duration-300 hover:-translate-y-0.5"
//           >
//             <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_top,_white,transparent_60%)]" />
//             <div className="relative text-left">
//               <p className="text-xs font-semibold tracking-wide uppercase">Admin</p>
//               <p className="mt-1 text-sm font-semibold">Library Control & Seats</p>
//               <p className="mt-2 text-[11px] text-slate-900/80">
//                 Register students, manage seats and check availability.
//               </p>
//             </div>
//           </button>

//           {/* STUDENT */}
//           <button
//             onClick={() => navigate("/student")}
//             className="group relative overflow-hidden rounded-2xl bg-gradient-to-br 
//             from-indigo-500/80 via-purple-500/80 to-fuchsia-500/80 
//             text-slate-50 py-5 px-4 shadow-xl hover:shadow-2xl 
//             transition-all duration-300 hover:-translate-y-0.5"
//           >
//             <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_top,_white,transparent_60%)]" />
//             <div className="relative text-left">
//               <p className="text-xs font-semibold tracking-wide uppercase">Student</p>
//               <p className="mt-1 text-sm font-semibold">View ID & Seat Details</p>
//               <p className="mt-2 text-[11px] text-slate-100/80">
//                 Enter registration number to see your ID card and seat.
//               </p>
//             </div>
//           </button>

//         </div>

//         {/* ENQUIRY CARD */}
//         <div className="mt-4">
//           <button
//             onClick={() => navigate("/enquiry")}
//             className="group relative overflow-hidden rounded-2xl w-full bg-gradient-to-br 
//             from-cyan-400/80 via-blue-500/80 to-indigo-500/80 
//             text-slate-900 py-5 px-4 shadow-xl hover:shadow-2xl 
//             transition-all duration-300 hover:-translate-y-0.5"
//           >
//             <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_top,_white,transparent_60%)]" />
//             <div className="relative text-left">
//               <p className="text-xs font-semibold tracking-wide uppercase">Enquiry</p>
//               <p className="mt-1 text-sm font-semibold">Ask a Question / Submit a Request</p>
//               <p className="mt-2 text-[11px] text-slate-900/70">
//                 Have a question? Submit an enquiry to the library staff.
//               </p>
//             </div>
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }
















import { useNavigate } from "react-router-dom";
import { FiUser, FiUsers, FiHelpCircle } from "react-icons/fi";

export default function LoginPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">

      {/* Background Glow Orbs */}
      <div className="pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-emerald-500/20 blur-[160px] rounded-full" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-fuchsia-500/20 blur-[160px] rounded-full" />
        <div className="absolute top-1/2 -left-10 w-64 h-64 bg-cyan-400/10 blur-[130px] rounded-full" />
      </div>

      {/* Main Container */}
      <div className="relative text-center max-w-3xl mx-auto px-6 animate-fadeIn">

        {/* Heading */}
        <p className="text-[11px] uppercase tracking-[0.25em] text-emerald-300 mb-2">
          Library Management System
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-xl">
          Welcome to  Library Portal
        </h1>

        <p className="text-slate-300 mt-3 text-sm md:text-base">
          Choose an area to continue – manage library, check seats, or submit an enquiry.
        </p>

        {/* Role Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">

          {/* ADMIN CARD */}
          <button
            onClick={() => navigate("/admin")}
            className="group bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 
            hover:border-emerald-400/50 transition-all shadow-[0_0_20px_rgba(0,0,0,0.6)] 
            hover:shadow-[0_0_45px_rgba(16,185,129,0.5)] hover:-translate-y-1"
          >
            <FiUsers className="text-emerald-300 text-3xl mx-auto mb-3 group-hover:scale-110 transition" />
            <h3 className="text-lg font-semibold text-white">Admin</h3>
            <p className="text-[12px] text-slate-300 mt-1">
              Register students, manage seats & books.
            </p>
          </button>

          {/* STUDENT CARD */}
          <button
            onClick={() => navigate("/student")}
            className="group bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 
            hover:border-fuchsia-400/50 transition-all shadow-[0_0_20px_rgba(0,0,0,0.6)] 
            hover:shadow-[0_0_45px_rgba(244,114,182,0.5)] hover:-translate-y-1"
          >
            <FiUser className="text-fuchsia-300 text-3xl mx-auto mb-3 group-hover:scale-110 transition" />
            <h3 className="text-lg font-semibold text-white">Student</h3>
            <p className="text-[12px] text-slate-300 mt-1">
              View your ID card, seat info & issued books.
            </p>
          </button>

          {/* ENQUIRY CARD */}
          <button
            onClick={() => navigate("/enquiry")}
            className="group bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 
            hover:border-cyan-400/50 transition-all shadow-[0_0_20px_rgba(0,0,0,0.6)] 
            hover:shadow-[0_0_45px_rgba(34,211,238,0.4)] hover:-translate-y-1"
          >
            <FiHelpCircle className="text-cyan-300 text-3xl mx-auto mb-3 group-hover:scale-110 transition" />
            <h3 className="text-lg font-semibold text-white">Enquiry</h3>
            <p className="text-[12px] text-slate-300 mt-1">
              Have a question? Submit library enquiry.
            </p>
          </button>

        </div>
      </div>
    </div>
  );
}
