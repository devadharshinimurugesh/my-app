import { useState } from "react";


function Application(props)
{
    const [sid, setId] = useState('');
    const [sname, setName]=useState('')
    const [sdept, setDept]=useState('')
    function idHandler(event)
    {
        setId(event.target.value);
    }
    function nameHandler(event)
    {
        //console.log(event.target.value);
        setName(event.target.value)
    }
    function deptHandler(event)
    {
        //console.log(event.target.value);
        setDept(event.target.value)
    }
    function saveStudent(event)
    {
        event.preventDefault()
        
       const student = {
    studentId: parseInt(sid),
    studentName: sname,
    department: sdept
}
    //console.log(student);
      props.saveStudent(student);
      setId('');
      setName('');
       setDept('')
    }
    return (
        <div>
        <h1>Application Form</h1>
        <form onSubmit={saveStudent}>
            
                Id:<input type="number" onChange={idHandler} value={sid}></input><br></br>
            Name:<input type="text" onChange={nameHandler} value={sname}></input> <br></br>
            Department:<input type="text" onChange={deptHandler} value={sdept}></input><br></br>
            <button type="submit">Submit</button>
        </form>
        </div>
    );
}


export default Application;

