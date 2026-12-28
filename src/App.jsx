
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Home from './components/Home'
import RegistrationForm from './components/RegistrationForm'
import Dashboard from './components/Dashboard'
import Counter from './components/Counter'
import Todo from './components/Todo'
import Accordian from './components/Accordian'
import Tabs from './components/Tabs'
import Carousel from './components/Carousel'
import SearchFilter from './components/SearchFilter'
import StarRating from './components/StarRating'
import InfiniteScroll from './components/InfiniteScroll'
import ProductsWithPagination from './components/pagination/ProductsWithPagination'
import DebounceSearch from './components/DebounceSearch'
import AddToCart from './components/AddToCart'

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
        <Route path='/search-filter' element={<SearchFilter/>}/>
        <Route path='/accordian' element={<Accordian/>}/>
        <Route path='/tabs' element={<Tabs/>}/>
        <Route path='/carousel' element={<Carousel/>}/>
        <Route path='/star-rating' element={<StarRating/>}/>
        <Route path='/infinite-scroll' element={<InfiniteScroll/>}/>
        <Route path='/pagination' element={<ProductsWithPagination/>}/>
        <Route path='/debounce-search' element={<DebounceSearch/>}/>
        <Route path='/add-to-cart' element={<AddToCart/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
