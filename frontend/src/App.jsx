import { Route, Routes } from 'react-router-dom'
// import './App.css'
import NavBar from './components/NavBar'
import Addtask from './components/Addtask'
import List from './components/List'

function App() {

  return (
    <>
      <NavBar />

      <Routes>
        <Route  path='/'element={<List/>}/>
        <Route path='/add'element={<Addtask/>}/>
      </Routes>

      {/* <h1>Todo App</h1> */}
    </>
  )
}

export default App
