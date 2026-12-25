
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'

import Navbar from './components/Navbar'
import Login from './components/Login'
import Home from './components/Home'
import RegistrationForm from './components/RegistrationForm'
import Dashboard from './components/Dashboard'
import Counter from './components/Counter'
import Todo from './components/Todo'
import Products from './components/Products'
import Accordian from './components/Accordian'
import Tabs from './components/Tabs'
import Modal from './components/Modal'


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/navbar' element={<Navbar/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<RegistrationForm/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/counter' element={<Counter/>}/>
        <Route path='/todo' element={<Todo/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/accordian' element={<Accordian/>}/>
        <Route path='/tabs' element={<Tabs/>}/>
        <Route path='/modal' element={<Modal/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
