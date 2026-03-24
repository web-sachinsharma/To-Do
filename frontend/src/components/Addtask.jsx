import React, { useState } from 'react'
import '../style/addtask.css'
import { useNavigate } from 'react-router-dom';
const Addtask = () => {

    const [taskdata, settaskdata] = useState();
    const navigate = useNavigate();

    const hendaladdtask = async () => {
        console.log(taskdata);
        if (taskdata == "") {
            alert("Tital Is Blank")
        }
        else {

            let result = await fetch('http://localhost:2100/add-task', {
                method: "Post",
                body: JSON.stringify(taskdata),
                headers: {
                    'Content-Type': 'Application/JSON'
                }

            })
            result = await result.json()
            if (result) {
                navigate('/');
                console.log("New Task Added ! ");

            }
            else {

            }
        }

    }
    return (
        <>
            <div className='container'>
                <h1 className='task'>Add New Task</h1>
                <nav className='form'>
                    <label htmlFor="" className='tital'>Title :</label><br />
                    <input onChange={(e) => settaskdata({ ...taskdata, title: e.target.value })} type="text" name='title' placeholder='Enter Task title' /><br />
                    <label htmlFor="">Description :</label><br />
                    <textarea onChange={(e) => settaskdata({ ...taskdata, description: e.target.value })} name="description" placeholder='Enter task Description' id=""></textarea><br />
                    <button onClick={hendaladdtask} className='btn'>Add Task</button>
                </nav>
            </div>
        </>
    )
}

export default Addtask