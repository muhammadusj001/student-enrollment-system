import { useMemo, useState } from "react";

const statusOptions = ["Pending", "Active", "Completed", "Dropped"];

const validateEmail = (value) => /^\S+@\S+\.\S+$/.test(value);
const validatePhone = (value) => /^\d{10}$/.test(value);

export default function StudentForm({ initialData, onClose, onSave }) {
  const [formData, setFormData] = useState(() => ({
    name: initialData?.name || "",
    email: initialData?.email || "",
    phone: initialData?.phone || "",
    course: initialData?.course || "",
    status: initialData?.status || "Pending"
  }));
  const [errors, setErrors] = useState({});
  const isEditing = Boolean(initialData?._id);

  const isValid = useMemo(() => {
    return (
      formData.name.trim() &&
      validateEmail(formData.email) &&
      validatePhone(formData.phone) &&
      formData.course.trim()
    );
  }, [formData]);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!formData.name.trim()) nextErrors.name = "Name is required";
    if (!validateEmail(formData.email)) nextErrors.email = "Enter a valid email";
    if (!validatePhone(formData.phone)) nextErrors.phone = "Phone must be exactly 10 digits";
    if (!formData.course.trim()) nextErrors.course = "Course is required";

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;
    onSave({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      course: formData.course.trim(),
      status: formData.status
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-soft transition-all duration-200 animate-[fadeIn_0.2s_ease-out] dark:bg-slate-900">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              {isEditing ? "Edit Student" : "Add Student"}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
              Fill in the student details below.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:text-slate-300"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Name
            </label>
            <input
              value={formData.name}
              onChange={handleChange("name")}
              placeholder="Student name"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-rose-500">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Email
            </label>
            <input
              value={formData.email}
              onChange={handleChange("email")}
              placeholder="email@example.com"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Phone
            </label>
            <input
              value={formData.phone}
              onChange={(event) => {
                const digitsOnly = event.target.value.replace(/\D/g, "").slice(0, 10);
                setFormData((prev) => ({ ...prev, phone: digitsOnly }));
              }}
              placeholder="10-digit phone number"
              inputMode="numeric"
              maxLength={10}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-rose-500">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Course
            </label>
            <input
              value={formData.course}
              onChange={handleChange("course")}
              placeholder="Course name"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            {errors.course && (
              <p className="mt-1 text-xs text-rose-500">{errors.course}</p>
            )}
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Status
            </label>
            <select
              value={formData.status}
              onChange={handleChange("status")}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-indigo-300"
            >
              {isEditing ? "Save Changes" : "Add Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
