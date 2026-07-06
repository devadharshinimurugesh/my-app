import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Info from "./Info";
import Application from "./Application";
import './Header.css'
import axios from "axios";
function Header(props)
{
    //console.log(props.students);
    function saveStudent(student){
        props.saveStudent(student)
    }
    function deleteStud(id){
        props.deleteStud(id)
    }
    function updateStudent(s){
        props.updateStudent(s)
    }
    return (


         <BrowserRouter>
        <div>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/students">Student Details</Link></li>
                <li><Link to="/applicationForm">Application Form</Link></li>
            </ul>
           
            <Routes>
                <Route exact path='/' element={< Home />}></Route>
                <Route exact path='/students' element={< Info  students={props.students} deleteStud={deleteStud}updateStudent={updateStudent}/>}></Route>
                <Route exact path='/applicationForm' element={<Application saveStudent={saveStudent}/>}></Route>
            </Routes>
            


           
        </div>
        </BrowserRouter>
    );
}


export default Header;