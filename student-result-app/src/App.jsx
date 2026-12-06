import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list"); // "list" | "add" | "edit" | "details"
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("id");

  async function handleLoadStudents() {
    setIsLoading(true);
    try {
      const data = await getAllStudents();
      setStudents(data);
    } catch (error) {
      alert("Failed to load students. Make sure JSON Server is running on port 5000.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleOpenAdd() {
    setSelectedStudent(null);
    setMode("add");
  }

  function handleOpenEdit(student) {
    setSelectedStudent(student);
    setMode("edit");
  }

  function handleOpenDetails(student) {
    setSelectedStudent(student);
    setMode("details");
  }

  async function handleFormSubmit(studentData) {
    setIsLoading(true);
    try {
      if (mode === "edit" && selectedStudent) {
        await updateStudent(selectedStudent.id, studentData);
        alert('Student updated successfully! Click "Load Students" to refresh the list.');
      } else {
        await createStudent(studentData);
        alert('Student added successfully! Click "Load Students" to refresh the list.');
      }
      setSelectedStudent(null);
      setMode("list");
    } catch (error) {
      alert("Unable to save student record. Check JSON Server on port 5000.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDeleteStudent(id) {
    setIsLoading(true);
    try {
      await deleteStudent(id);
      alert('Student deleted successfully! Click "Load Students" to refresh the list.');
    } catch (error) {
      alert("Failed to delete student. Check JSON Server on port 5000.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Student Result Management</h1>
        <p>React + useState + Fetch API + JSON Server (Port 5000)</p>
      </header>

      <main className="app-main">
        {mode === "list" && (
          <StudentList
            students={students}
            searchTerm={searchTerm}
            sortField={sortField}
            isLoading={isLoading}
            onSearchChange={setSearchTerm}
            onSortChange={setSortField}
            onLoadStudents={handleLoadStudents}
            onAddClick={handleOpenAdd}
            onEditClick={handleOpenEdit}
            onDeleteClick={handleDeleteStudent}
            onViewClick={handleOpenDetails}
          />
        )}

        {(mode === "add" || mode === "edit") && (
          <StudentForm
            key={selectedStudent ? selectedStudent.id : "new"}
            initialStudent={mode === "edit" ? selectedStudent : null}
            onSubmit={handleFormSubmit}
            onCancel={() => {
              setSelectedStudent(null);
              setMode("list");
            }}
            isSubmitting={isLoading}
          />
        )}

        {mode === "details" && (
          <StudentDetails
            student={selectedStudent}
            onBack={() => {
              setSelectedStudent(null);
              setMode("list");
            }}
          />
        )}
      </main>
    </div>
  );
}

export default App;
