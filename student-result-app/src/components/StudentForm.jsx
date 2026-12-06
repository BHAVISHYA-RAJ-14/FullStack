import React, { useState } from "react";

function StudentForm({ initialStudent, onSubmit, onCancel, isSubmitting }) {
  const isEditMode = Boolean(initialStudent);

  const [name, setName] = useState(initialStudent ? initialStudent.name : "");
  const [section, setSection] = useState(initialStudent ? initialStudent.section : "");
  const [marks, setMarks] = useState(initialStudent ? String(initialStudent.marks) : "");
  const [grade, setGrade] = useState(initialStudent ? initialStudent.grade : "");
  const [errorMsg, setErrorMsg] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setErrorMsg("");

    const trimmedName = name.trim();
    const trimmedSection = section.trim().toUpperCase();
    const numericMarks = Number(marks);
    const trimmedGrade = grade.trim().toUpperCase();

    if (!trimmedName || !trimmedSection || marks === "" || !trimmedGrade) {
      setErrorMsg("All fields (Name, Section, Marks, Grade) are required.");
      return;
    }

    if (Number.isNaN(numericMarks) || numericMarks < 0 || numericMarks > 100) {
      setErrorMsg("Marks must be a valid number between 0 and 100.");
      return;
    }

    onSubmit({
      name: trimmedName,
      section: trimmedSection,
      marks: numericMarks,
      grade: trimmedGrade,
    });
  }

  return (
    <section className="panel form-panel">
      <h2>{isEditMode ? "Edit Student Record" : "Add New Student"}</h2>

      {errorMsg && <div className="error-box">{errorMsg}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="studentName">Name</label>
          <input
            id="studentName"
            type="text"
            className="input-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Aarav Sharma"
          />
        </div>

        <div className="form-group">
          <label htmlFor="studentSection">Section</label>
          <input
            id="studentSection"
            type="text"
            className="input-control"
            value={section}
            onChange={(e) => setSection(e.target.value)}
            placeholder="e.g., A"
          />
        </div>

        <div className="form-group">
          <label htmlFor="studentMarks">Marks (0 - 100)</label>
          <input
            id="studentMarks"
            type="number"
            min="0"
            max="100"
            className="input-control"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            placeholder="e.g., 89"
          />
        </div>

        <div className="form-group">
          <label htmlFor="studentGrade">Grade</label>
          <input
            id="studentGrade"
            type="text"
            className="input-control"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            placeholder="e.g., A+"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting
              ? "Saving..."
              : isEditMode
              ? "Save Changes"
              : "Add Student"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
