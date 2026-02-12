import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Moon,
  Sun,
  Users,
  GraduationCap,
  Search,
  Filter,
  Plus
} from "lucide-react";
import StudentForm from "../components/StudentForm.jsx";
import StudentList from "../components/StudentList.jsx";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem("theme");
    return stored ? stored === "dark" : false;
  });

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/students`);
      setStudents(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const courses = useMemo(() => {
    const unique = new Set(students.map((s) => s.course).filter(Boolean));
    return ["All", ...unique];
  }, [students]);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesName = student.name
        ?.toLowerCase()
        .includes(search.trim().toLowerCase());
      const matchesCourse =
        courseFilter === "All" || student.course === courseFilter;
      return matchesName && matchesCourse;
    });
  }, [students, search, courseFilter]);

  const pendingCount = useMemo(
    () => students.filter((student) => student.status === "Pending").length,
    [students]
  );

  const openAddForm = () => {
    setEditingStudent(null);
    setIsFormOpen(true);
  };

  const openEditForm = (student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingStudent(null);
  };

  const handleSave = async (payload) => {
    if (editingStudent?._id) {
      await axios.put(`${API_BASE}/students/${editingStudent._id}`, payload);
    } else {
      await axios.post(`${API_BASE}/students`, payload);
    }
    await fetchStudents();
    closeForm();
  };

  const handleDelete = async (studentId) => {
    await axios.delete(`${API_BASE}/students/${studentId}`);
    await fetchStudents();
  };

  return (
    <div className="min-h-screen bg-slate-50 transition-colors duration-300 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4 rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-500 p-8 text-white shadow-soft">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-100">
                Student Course Enrollment
              </span>
              <button
                onClick={() => setIsDark((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/30"
              >
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
                {isDark ? "Light" : "Dark"} mode
              </button>
            </div>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 className="text-3xl font-semibold text-white md:text-4xl">
                  Enrollment Dashboard
                </h1>
                <p className="mt-2 text-sm text-indigo-100">
                  Manage student registrations, update status, and keep track of
                  courses in one place.
                </p>
              </div>
              <button
                onClick={openAddForm}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/90 px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow-soft transition hover:bg-white"
              >
                <Plus size={16} /> Add Student
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-5 shadow-soft dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Total Students
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                    {students.length}
                  </p>
                </div>
                <span className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
                  <Users size={20} />
                </span>
              </div>
            </div>
            <div className="rounded-2xl bg-white p-5 shadow-soft dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Pending Review
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                    {pendingCount}
                  </p>
                </div>
                <span className="rounded-2xl bg-amber-50 p-3 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300">
                  <GraduationCap size={20} />
                </span>
              </div>
            </div>
            <div className="rounded-2xl bg-white p-5 shadow-soft dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Active Courses
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                    {courses.length - 1}
                  </p>
                </div>
                <span className="rounded-2xl bg-sky-50 p-3 text-sky-600 dark:bg-sky-500/10 dark:text-sky-300">
                  <Filter size={20} />
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-soft dark:bg-slate-900">
            <div className="grid gap-4 md:grid-cols-[1.5fr_1fr_auto] md:items-center">
              <div className="relative">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by student name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-700 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div className="relative">
                <Filter
                  size={16}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <select
                  value={courseFilter}
                  onChange={(event) => setCourseFilter(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-700 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {courses.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>
              <div className="rounded-xl bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-200">
                {filteredStudents.length} Students
              </div>
            </div>
          </div>

          <StudentList
            students={filteredStudents}
            onEdit={openEditForm}
            onDelete={handleDelete}
            loading={loading}
          />
        </div>
      </div>

      {isFormOpen && (
        <StudentForm
          initialData={editingStudent}
          onClose={closeForm}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
