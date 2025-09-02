import React from 'react'
import Navbar from '../components/Navbar'
import hero_banner from '../assets/hero_banner.jpg'
import hero_title from '../assets/hero_title.png'
import play_icon from '../assets/play_icon.png'
import info_icon from '../assets/info_icon.png'
import TitleCards from '../components/TitleCards'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <>  

      <body className=' font-poppins '>
      <Navbar />
      <div className="hero relative">
        <img src={hero_banner} alt="" className='w-full mask-fade-right' />
        <div className="hero-caption absolute w-full pl-[6%] bottom-0 ">
          <img src={hero_title} alt="" className=' w-[90%] max-w-[420px] mb-8 ' />
          <p className='max-w-[700px] text-[17px] mb-4' >Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad delectus necessitatibus nostrum unde ullam earum tenetur dolorem error iste ea praesentium ess.</p>
          <div className="hero-btns flex gap-2 mb-[50px]">
            <button className=' border-0 outline-0 px-5 py-2 inline-flex items-center gap-3 text-[15px] font-semibold bg-white rounded cursor-pointer text-black hover:bg-[#ffffffbf] '> <img src= {play_icon} alt="" className=' w-6 '/>Play </button>
            <button className=' border-0 outline-0 px-5 py-2 inline-flex items-center gap-3 text-[15px] font-semibold rounded cursor-pointer  bg-[#6d6d6eb3] hover:bg-[#6d6d6e66] ' > <img src= {info_icon} alt="" className='w-6 '/>More Info </button>
          </div>
          <TitleCards />
        </div>
      </div> 
      <div className="more-cards pl-[6%] ">
        <TitleCards title={'Blockbuster Movies'} category={"top_rated"}/>
        <TitleCards title={'Only on Netflix'} category={"now_playing"} />
        <TitleCards title={'Upcoming'} category={"upcoming"} />
        <TitleCards title={'Top Pics for you'} category={"popular"} />
      </div>
      <Footer />
      </body>
    </>
    
  )
}

export default Home
