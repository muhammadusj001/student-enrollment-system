export default function StudentList({ students, onEdit, onDelete, loading }) {
  if (loading) {
    return (
      <div className="rounded-2xl bg-white p-6 text-sm text-slate-600 shadow-soft dark:bg-slate-900 dark:text-slate-300">
        Loading students...
      </div>
    );
  }

  if (!students.length) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center text-sm text-slate-600 shadow-soft dark:bg-slate-900 dark:text-slate-300">
        No students found. Add a new student to get started.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-soft dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-800/60 dark:text-slate-300">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Course</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {students.map((student) => {
              const statusValue = student.status || "Pending";
              const normalizedStatus = statusValue.toLowerCase();
              const isPending = normalizedStatus === "pending";
              const statusClasses =
                normalizedStatus === "active"
                  ? "rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700"
                  : normalizedStatus === "completed"
                    ? "rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700"
                    : normalizedStatus === "dropped"
                      ? "rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700"
                      : "rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700";
              return (
                <tr
                  key={student._id}
                  className={
                    isPending
                      ? "bg-amber-50/60 hover:bg-amber-50 dark:bg-amber-500/10 dark:hover:bg-amber-500/20"
                      : "bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800"
                  }
                >
                  <td className="px-6 py-4 font-medium text-slate-800 dark:text-white">
                    {student.name}
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{student.email}</td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{student.course}</td>
                  <td className="px-6 py-4">
                    <span className={statusClasses}>{statusValue}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => onEdit(student)}
                        className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onDelete(student._id)}
                        className="rounded-lg border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 dark:border-rose-400/40 dark:text-rose-300"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
