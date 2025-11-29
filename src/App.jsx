
import { Outlet } from 'react-router-dom'
import './App.css'
import Footer from './Footer/Footer'
import Navbar from './Navbar/Navbar'

function App() {


  return (
    <div className='text-white'>
      <Navbar></Navbar>
      <div className='px-3 md:px-10 bg-black'>
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  )
}

export default App
