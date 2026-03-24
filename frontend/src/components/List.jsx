import React, { Fragment, useEffect, useState } from 'react'
import '../style/list.css'
const List = () => {
    const [taskData, settaskData] = useState();

    useEffect(() => {
        getlistdata();
    }, [])


    const getlistdata = async () => {
        let list = await fetch('http://localhost:2100/tasks');
        list = await list.json()

        if (list.success) {
            settaskData(list.result)
        }
    }

    const deletetask = async (id) => {
        let item = await fetch('http://localhost:2100/delete/'+id,{method:"delete"});
        item = await item.json()

        if (item.success) {
            getlistdata();
        }

    }
    return (
        <div>
            <h1 className='to'>To Do List</h1>
            <ul className='task-list'>
                <li className='list-header'>S.No</li>
                <li className='list-header'>Title</li>
                <li className='list-header'>Description</li>
                <li className='list-header'>Action</li>


                {
                    taskData && taskData.map((item, index) => (
                        <Fragment key={item._id}>
                            <li className='list-item , box'>{index + 1}</li>
                            <li className='list-item'>{item.title}</li>
                            <li className='list-item'>{item.description}</li>
                            <li className='list-item'><button onClick={() => deletetask(item._id)} className='btn-2'>Delete</button></li>
                        </Fragment>
                    ))
                }
            </ul>
        </div>
    )
}

export default List