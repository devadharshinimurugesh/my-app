import { useState } from "react";

function Info(props) {
  const [sname, setName] = useState("");
  const [sdept, setDept] = useState("");
  const [sid, setId] = useState("");
  const [edit, setEdit] = useState(false);
  
  function idHandler(event)
  {
    setId(event.target.value);
  }

  function nameHandler(event) {
    setName(event.target.value);
  }

  function deptHandler(event) {
    setDept(event.target.value);
  }

  function deleteStud(id) {
    props.deleteStud(id);
  }

  
  function editStudent(student) {
    setEdit(true);
    setId(student.studentId);               
    setName(student.studentName);
    setDept(student.department);
  }

  function updateStud(event) {
    
    event.preventDefault();

    const student = {
      studentId: sid,
      studentName: sname,
      department: sdept,
    };
     props.updateStudent(student);

    setEdit(false);
    setId("");
    setName("");
    setDept("");
  }

  return (
    <div>
      <h1>Student Details</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {props.students.map((s) => (
            <tr key={s.studentId}>
              <td>{s.studentId}</td>
              <td>{s.studentName}</td>
              <td>{s.department}</td>
              <td>
                <button onClick={() => deleteStud(s.studentId)}>Delete</button>

                {/* FIX: function name mismatch */}
                <button onClick={() => editStudent(s)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <hr />

      {edit && (
        <form onSubmit={updateStud}>
          <h3>EDit Student</h3>
          Id:<input type="number" onChange={idHandler} value={sid}></input><br></br>
          Name:
          <input type="text" onChange={nameHandler} value={sname} />
          <br />

          Department:
          <input type="text" onChange={deptHandler} value={sdept} />
          <br />

          <button type="submit">Submit</button>
        </form>
      )}
    </div>
  );
}

export default Info;