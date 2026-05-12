import React from 'react'
import img from '../assets/plant.png'
import down from '../assets/down.png'
import search from '../assets/search.png'
import bag from '../assets/bag.png'
import line from '../assets/line.png'

function Navbar() {
  return (
    <>
      <div className='w-full h-[70px] flex justify-between items-center pt-[450px] '>
        <div className='flex gap-2 pl-9 '>
            <img  className='w-[25px] h-[30px] pt-2'
             src={img} alt="logo" />
            <h1 className='text-[28px] font-[Black] text-[#FFFFFF] Log'>FloraVision.</h1>
        </div>
        <div className='flex justify-between items-center gap-10 text-amber-50'>
            <p className='text'>Home</p>
            <div className='flex gap-2 items-center'>
            <p className='text'>Plants Type </p>
            <img  className="w-[14px] h-[7px] " src={down} alt="arrow" />
            </div>
            <p className='text'>More</p>
            <p className='text'> Contact</p>

        </div>
        <div className='flex justify-between items-center gap-8 pr-9'>
            <img className="w-[20px] h-[18px]" src={search}  alt="search" />
            <img className="w-[20px] h-[18px]" src={bag} alt="bag" />
            <img  className="w-[28px] h-[24px]" src={line} alt="straight line" />

            </div>  

               
      </div>
    </>
  )
}
export default Navbar
