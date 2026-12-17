import Advertisement from './Advertisement'
import Navbar from './Navbar'
import HeroCarousel from './Heropage_corousel'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Sports_Carousel from './Sports_corousel'
import Movies_Carousel from './Movies_Corousel'
import Tv_Carousel from './TV_corousel'
// import sparks_Carousel from './Sparks_corousel'
import SparksCarousel from './Sparks_corousel'
import SearchPage from './SearchPage'
import Footer from './Footer'
const router= createBrowserRouter([
{path:'/', element:<div><Navbar/><HeroCarousel/></div>},
{path:'/sports',element:<div><Navbar/><Sports_Carousel/></div>},
{path:'/movies',element:<div><Navbar/><Movies_Carousel/></div>},
{path:'/tv',element:<div><Navbar/><Tv_Carousel/></div>},
{path:'/sparks',element:<div><Navbar/><SparksCarousel/></div>},
{path:'/search' , element:<div><Navbar/><SearchPage/><Footer/></div>}

])

export default function Heropage() {
  return (
    <RouterProvider router={router}>
   
    </RouterProvider>
     
    
  )
}
