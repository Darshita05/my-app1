import React, { useState } from "react";

const App = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [students, setStudents] = useState([]);

  const addStudent = () => {
    const newStudent = firstName + " " + lastName;

    setStudents([...students, newStudent]);

    setFirstName("");
    setLastName("");
  };

  return (
    <>
      <h1>Add Student Form</h1>

      <input
        type="text"
        placeholder="Enter First Name"
        value={firstName}
        onChange={(event) => setFirstName(event.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Enter Last Name"
        value={lastName}
        onChange={(event) => setLastName(event.target.value)}
      />

      <br />
      <br />

      <button onClick={addStudent}>Add Student</button>

      <hr />

      {students.map((student, index) => {
        return <h3 key={index}>{student}</h3>;
      })}
    </>
  );
};

export default App;