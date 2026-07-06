import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import { useEffect, useState } from 'react';
import axios from 'axios';
function App() {
  const [students, setStudents]=useState([])
 
  
//get students
  const getStudents=async ()=>{
    try
    {
      const res=await axios.get("http://localhost:5030/api/Student")
      //console.log(res.data);
      setStudents(res.data);
    }
    catch (error)
    {
      console.error(error);
    }
  }; // load data when page opens
  useEffect(()=>{
    getStudents()
  }, [])
 // add student
  const saveStudent=async (student)=>{
    try
    {
        const res=await axios.post("http://localhost:5030/api/Student", student)
        console.log(res.data);
        getStudents()
    }
    catch (error)
    {
      console.error(error);
    }
  };

 //delete students
 //console.log(students);
 const deleteStud = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:5030/api/Student/${id}`);
      console.log(res.data);
      getStudents();
    }
    catch (error) 
    {
      console.error(error);
    }   
    };
  const updateStudent = async (student) => {
  try {
    const res = await axios.put(
      `http://localhost:5030/api/Student/${student.studentId}`,
      student
    );

    console.log(res.data);
    getStudents();
  }
  catch (error) {
    console.error(error);
  }
};
  return (
     <div className="App">
      <Header
        students={students}
        saveStudent={saveStudent}
        deleteStud={deleteStud}
        updateStudent={updateStudent}
      />
    </div>
   
  );
}


export default App;