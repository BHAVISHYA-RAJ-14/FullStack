import React from "react";

function StudentDetails({ student, onBack }) {
  if (!student) {
    return null;
  }

  const statusText = Number(student.marks) >= 40 ? "Pass" : "Fail";

  return (
    <section className="panel details-panel">
      <h2>Student Result Details</h2>

      <dl className="details-grid">
        <div className="detail-row">
          <dt>Student ID</dt>
          <dd>{student.id}</dd>
        </div>
        <div className="detail-row">
          <dt>Name</dt>
          <dd>{student.name}</dd>
        </div>
        <div className="detail-row">
          <dt>Section</dt>
          <dd>{student.section}</dd>
        </div>
        <div className="detail-row">
          <dt>Marks</dt>
          <dd>{student.marks} / 100</dd>
        </div>
        <div className="detail-row">
          <dt>Grade</dt>
          <dd>
            <span className="grade-badge">{student.grade}</span>
          </dd>
        </div>
        <div className="detail-row">
          <dt>Result Status</dt>
          <dd>{statusText}</dd>
        </div>
      </dl>

      <button type="button" className="btn btn-primary" onClick={onBack}>
        Back to Student List
      </button>
    </section>
  );
}

export default StudentDetails;
