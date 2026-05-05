import Navbar from './Navbar/Navbar'
import Footer from './footer/Footer'
import { Outlet } from 'react-router-dom';



export default function Layout(){
    return(
        <>
        <Navbar/>
        <div className=''>
        <Outlet/>
        </div>
        <div className='mb-20 md:m-0'>
        <Footer/>
        </div>
        </>
    )
}