import React from "react";

function StudentList({
  students,
  searchTerm,
  sortField,
  isLoading,
  onSearchChange,
  onSortChange,
  onLoadStudents,
  onAddClick,
  onEditClick,
  onDeleteClick,
  onViewClick,
}) {
  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filteredStudents = students.filter((student) => {
    if (!normalizedQuery) return true;
    return (
      student.name.toLowerCase().includes(normalizedQuery) ||
      student.section.toLowerCase().includes(normalizedQuery) ||
      student.grade.toLowerCase().includes(normalizedQuery)
    );
  });

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortField === "marks-desc") return Number(b.marks) - Number(a.marks);
    if (sortField === "marks-asc") return Number(a.marks) - Number(b.marks);
    if (sortField === "name-asc") return a.name.localeCompare(b.name);
    return Number(a.id) - Number(b.id);
  });

  return (
    <section className="panel">
      <div className="toolbar">
        <div className="toolbar-buttons">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onLoadStudents}
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Load Students"}
          </button>
          <button type="button" className="btn btn-success" onClick={onAddClick}>
            Add Student
          </button>
        </div>

        <div className="toolbar-filters">
          <input
            type="text"
            className="input-control"
            placeholder="Search by name, section, or grade..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <select
            className="input-control"
            value={sortField}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort students"
          >
            <option value="id">Sort: Default (ID)</option>
            <option value="marks-desc">Sort: Marks (High to Low)</option>
            <option value="marks-asc">Sort: Marks (Low to High)</option>
            <option value="name-asc">Sort: Name (A - Z)</option>
          </select>
        </div>
      </div>

      {sortedStudents.length === 0 ? (
        <div className="empty-state">
          {students.length === 0
            ? 'No students loaded yet. Click "Load Students" to fetch records from JSON Server.'
            : "No students match your current search filter."}
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Section</th>
                <th>Marks</th>
                <th>Grade</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.section}</td>
                  <td>{student.marks}</td>
                  <td>
                    <span className="grade-badge">{student.grade}</span>
                  </td>
                  <td className="action-cell">
                    <button
                      type="button"
                      className="btn btn-info"
                      onClick={() => onViewClick(student)}
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      className="btn btn-warning"
                      onClick={() => onEditClick(student)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => onDeleteClick(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentList;
