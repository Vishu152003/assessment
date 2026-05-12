import React from 'react'

import '../App.css'
import Navbar from './Navbar'
import right from '../assets/right.png'
import leaf from '../assets/leaf.png'
import arrow from '../assets/rightarrow.png'
import girl from '../assets/girl.png'
import star from '../assets/star.png'
import halfstar from '../assets/favorite.png'
import plant2 from '../assets/plant2.png'
import bag from '../assets/bag.png'
import cactus from '../assets/cactus.png'
import yellow from '../assets/yellow.png'
import straight from '../assets/straightleaf.png'
import open from '../assets/openleaf.png'
import girl2 from '../assets/girls2.jpeg'
import girl3 from '../assets/girls3.jpeg'
import girl4 from '../assets/girls4.jpeg'
import img from '../assets/plant.png'
function Home() {
  return (
    <>
    
    <div className='home'>
        <Navbar/>
        <div className='flex justify-between items-center'>
        <div className='flex flex-col justify-items-start gap-3 pt-36 pl-10'>
            <h1 className='text-8xl text-amber-50 font-semibold '>Earth's Exhale</h1>
            <div className='flex flex-col text-amber-50 font-normal tracking-wide font-["Roboto"]'>
            <p className=' font-["Inter", sans-serif] text-xl'>"Earth Exhale" symbolizes the purity and vitality of the Earth's natural</p>
            <p className='tracking-normal text-xl'>environment and its essential role in sustaining life</p>
            </div>
            <div className='flex gap-8'>
                <button className='border p-2 rounded-sm text-amber-50'>Buy Now</button>
                <div className='border p-3 rounded-3xl text-amber-50'>
                <img className="w-4 h-4 "   src={right} alt="right arrow" />
                </div>
            </div>
           </div>
           <svg width="0" height="0" style={{position:'absolute', overflow:'hidden'}}>
  <defs>
    <clipPath id="card-convex-top" clipPathUnits="objectBoundingBox">
      {/* top bows downward, normal rounded bottom corners */}
      <path d="
        M0.12,0
        Q0.5,0.08 0.88,0
        Q1,0 1,0.1
        L1,0.92
        Q1,1 0.88,1
        L0.12,1
        Q0,1 0,0.92
        L0,0.1
        Q0,0 0.12,0
        Z
      "/>
    </clipPath>
  </defs>
</svg>
           <div className='card'>
            <img  className='w-60 h-59 object-cover '
            src={leaf} alt=" plant" />
            <div className='card-content'>  
            <h3 className='text-[#FFFFFF] text-xl font-normal tracking-normal font-["Inter", sans-serif]  '>Indoor Plant</h3>
            <div className='flex gap-25'>
            <h1 className='text-[#FFFFFF] text-3xl font-normal tracking-normal font-["Inter", sans-serif] '>Aglaonema plant</h1>
            <img className='w-4 h-7 pt-3' src={arrow} alt=" right arrow" />
             </div>
             <button className='border rounded-sm text-amber-50 w-[100px] p-1'>Buy Now</button>
             <div className='carousel-dots'>
        <span></span>
        <span className='active'></span>
        <span></span>
      </div>
    </div>
              </div>
   </div>

<section>
<div className='pl-10'>
<div className=' flex flex-col border w-sm h-auto rounded-4xl p-8 gap-3 order border-[rgba(255,255,255,0.3)] 
                  bg-[rgba(255,255,255,0.05)] backdrop-blur-md'>
 <div className='flex gap-3 items-center'>
  <img  className="w-18 h-18 border rounded-[50%]" src={girl} alt="girl image" />
  <div className='flex flex-col gap-2'>
  <p className='text-xl text-[#FFFFFF]'>Ronnie Hamill</p>
  <div className='flex gap-6'>
   <img src={star} alt="star" />
   <img src={star} alt="star" />
   <img src={star} alt="star" />
   <img src={star} alt="star" />
   <img src={halfstar} alt="star" />
 </div>
 </div>
 </div>
 <div className='flex flex-col tracking-normal text-[#FFFFFF] text-md font-["Roboto"]'>
 <p>I can't express how thrilled I am with my</p>
 <p>new natural plants! They bring such a</p>
 <p>fresh and vibrant energy to my home</p>
 
  </div> 

</div>
</div>
</section>
<section>
  <h1 className='center text-[rgb(255,255,255)] font-semibold text-5xl py-20 text-center font-[Roboto]'>Our Trendy Plants</h1>
  <div className='flex  justify-around gap-20  h-[350px]  border  w-[65%] mx-auto rounded-[50px] border-[rgba(255,255,255,0.3)] 
                  bg-[rgba(255,255,255,0.05)] backdrop-blur-md overflow-visible'>
    <div className='relative flex  justify-between  items-center '>
    <img  className="w-[440px] h-[440px] absolute right-[600px] -top-30 bottom-0  z-10 overflow-visible   "
    src={plant2} alt="" />
    <div className='flex flex-col pl-[320px] gap-3 '>
    <h2 className='text-[#FFFFFF] text-2xl font-medium '>For Your  Desk Decoration</h2>
<div className='flex flex-col font-["Roboto"] text-[#FFFFFF]'>
     <p>I recently added a beautiful desk decoration plant to my workspace, and it</p> 
     <p>has made such a positive difference!</p>
     </div>
     <h2 className='text-[#FFFFFF] text-2xl font-medium'>Rs.599/- </h2>
     <div className='flex gap-5'>
      <button className='text-[#FFFFFF] border w-[30%] rounded-md  p-3  '>Explore</button>
       <div className='border p-2 text-white  '>
      <img className='w-9 h-7'  src={bag} alt="bag" />
      </div>
      </div>
     </div>

</div>
  </div>

</section>



<section className='py-44'>

  <div className='flex  justify-around gap-20  h-[350px]  border  w-[65%] mx-auto rounded-[50px] border-[rgba(255,255,255,0.3)] 
                  bg-[rgba(255,255,255,0.05)] backdrop-blur-md overflow-visible'>
    <div className='relative flex  justify-between  items-center '>
    <div className='flex flex-col pr-[370px] gap-3 '>
    <h2 className='text-[#FFFFFF] text-2xl font-medium '>For Your  Desk Decoration</h2>
<div className='flex flex-col font-["Roboto"] text-[#FFFFFF]'>
     <p>I recently added a beautiful desk decoration plant to my workspace, and it</p> 
     <p>has made such a positive difference!</p>
     </div>
     <h2 className='text-[#FFFFFF] text-2xl font-medium'>Rs.599/- </h2>
     <div className='flex gap-5'>
      <button className='text-[#FFFFFF] border w-[30%] rounded-md  p-3  '>Explore</button>
       <div className='border p-2 text-white  '>
      <img className='w-9 h-7'  src={bag} alt="bag" />
      </div>
      </div>
     </div>
     <img  className="w-[440px] h-[440px] absolute left-[570px] -top-30 bottom-0  z-10 overflow-visible   "
    src={cactus} alt="" />

</div>
  </div>

</section>
   </div>

<section className='w-full h-[1400px] bg-[#0a120a] relative top-[-400px]  '>
  <h1 className='text-white font-bold pt-8 text-5xl text-center'>Our Top Selling Plants</h1>
  <div className='flex  justify-center items-center gap-0'> 
      <svg width="0" height="0" style={{position:'absolute', overflow:'hidden'}}>
  <defs>
    <clipPath id="card-convex-top" clipPathUnits="objectBoundingBox">
      {/* top bows downward, normal rounded bottom corners */}
      <path d="
        M0.12,0
        Q0.5,0.08 0.88,0
        Q1,0 1,0.1
        L1,0.92
        Q1,1 0.88,1
        L0.12,1
        Q0,1 0,0.92
        L0,0.1
        Q0,0 0.12,0
        Z
      "/>
    </clipPath>
  </defs>
</svg>
           <div className='card1'>
            <img  className='w-60 h-59 object-cover '
            src={leaf} alt=" plant" />
            <div className='card-content1 '>  
           <h1 className='text-[#FFFFFF] text-3xl font-normal tracking-normal font-["Inter", sans-serif] '>Aglaonema plant</h1>
           <p className='text-white font-medium text-xl'> The Aglaonema plant, commonly Known as Chinese Evergreen Known  for Its attractive foliage and ease of care</p>
           <div className='flex gap-48'>

            <h2 className='text-[#FFFFFF] text-2xl font-medium'>Rs.300/- </h2>
             
             <img  className="w-9 h-9 border border-white p-1" src={bag} alt="" />
             
            </div>
            </div>
               
    </div>

       <div className='card1'>
            <img  className='w-60 h-59 object-cover '
            src={plant2} alt=" plant" />
            <div className='card-content1 '>  
           <h1 className='text-[#FFFFFF] text-3xl font-normal tracking-normal font-["Inter", sans-serif] '>Plantain Lilies</h1>
           <p className='text-white font-medium text-xl'>hosts are primarily grown for their lush, decorative leaves , which comes in a wide variety of shapes , sizes.  </p>
           <div className='flex gap-48'>

            <h2 className='text-[#FFFFFF] text-2xl font-medium'>Rs.380/- </h2>
             
             <img  className="w-9 h-9 border border-white p-1" src={bag} alt="" />
             
            </div>
            </div>
               
    </div>
       <div className='card1'>
            <img  className='w-60 h-59 object-cover '
            src={yellow} alt=" plant" />
            <div className='card-content1 '>  
           <h1 className='text-[#FFFFFF] text-3xl font-normal tracking-normal font-["Inter", sans-serif] '>Cactus</h1>
           <p className='text-white font-medium text-xl'> It is known for their ability to thrive in arids environments</p>
           <div className='flex gap-48'>

            <h2 className='text-[#FFFFFF] text-2xl font-medium'>Rs.259/- </h2>
             
             <img  className="w-9 h-9 border border-white p-1" src={bag} alt="" />
             
            </div>
            </div>
               
    </div>


    </div>


<div className='flex  justify-center items-center gap-0'> 
      <svg width="0" height="0" style={{position:'absolute', overflow:'hidden'}}>
  <defs>
    <clipPath id="card-convex-top" clipPathUnits="objectBoundingBox">
      {/* top bows downward, normal rounded bottom corners */}
      <path d="
        M0.12,0
        Q0.5,0.08 0.88,0
        Q1,0 1,0.1
        L1,0.92
        Q1,1 0.88,1
        L0.12,1
        Q0,1 0,0.92
        L0,0.1
        Q0,0 0.12,0
        Z
      "/>
    </clipPath>
  </defs>
</svg>
           <div className='card1'>
            <img  className='w-60 h-59 object-cover '
            src={open} alt=" plant" />
            <div className='card-content1 '>  
           <h1 className='text-[#FFFFFF] py-6 text-3xl font-normal tracking-normal font-["Inter", sans-serif] '>Swiss cheese plant</h1>
           <p className='text-white font-medium text-xl'>It is a popular tropical houseplant known for its distinctive , perforated leaves </p>

           <div className='flex gap-48'>

            <h2 className='text-[#FFFFFF] text-2xl font-medium'>Rs.400/- </h2>
             
             <img  className="w-9 h-9 border border-white p-1" src={bag} alt="" />
             
            </div>
            </div>
               
    </div>

       <div className='card1'>
            <img  className='w-60 h-59 object-cover '
            src={straight} alt=" plant" />
            <div className='card-content1 '>  
           <h1 className='text-[#FFFFFF] text-3xl font-normal tracking-normal font-["Inter", sans-serif] '>Sansevieria plant</h1>
           <p className='text-white font-medium text-xl'>It is populat indoor plant admired for its striking appearance and low-maintenance nature   </p>
           <div className='flex gap-48'>

            <h2 className='text-[#FFFFFF] text-2xl font-medium'>Rs.450/- </h2>
             
             <img  className="w-9 h-9 border border-white p-1" src={bag} alt="" />
             
            </div>
            </div>
               
    </div>
       <div className='card1'>
            <img  className='w-60 h-59 object-cover '
            src={cactus} alt=" plant" />
            <div className='card-content1  '>
                
           <h1 className='text-[#FFFFFF] text-3xl font-normal tracking-normal font-["Inter", sans-serif] '>Agave plant</h1>
           <p className='text-white font-medium text-xl'> The Agave plant is a genus of succulent plants known for their striking rosette of thick , fleshy leaves and architectural forms</p>
           <div className='flex gap-48'>

            <h2 className='text-[#FFFFFF] text-2xl font-medium'>Rs.359/- </h2>
             
             <img  className="w-9 h-9 border border-white p-1" src={bag} alt="" />
             
            </div>
            </div>
               
    </div>


    </div>
 
  </section>  

  <section className='w-full h-[500px] bg-[#0a120a] relative top-[-400px]'>
   <h1 className='text-white font-bold pt-8 text-5xl text-center'>Customer Reviews</h1>
    <div className='flex justify-center items-center pt-20 '>
      <div className='pl-10'>
<div className=' flex flex-col border w-sm h-72 rounded-4xl p-8 gap-3 order border-[rgba(255,255,255,0.3)] 
                  bg-[rgba(255,255,255,0.05)] backdrop-blur-md'>
 <div className='flex gap-3 items-center'>
  <img  className="w-18 h-18 border rounded-[50%]" src={girl2} alt="girl image" />
  <div className='flex flex-col gap-2'>
  <p className='text-xl text-[#FFFFFF]'>Shelly Russel</p>
  <div className='flex gap-6'>
   <img src={star} alt="star" />
   <img src={star} alt="star" />
   <img src={star} alt="star" />
   <img src={star} alt="star" />
   <img src={halfstar} alt="star" />
 </div>
 </div>
 </div>
 <div className='flex flex-col tracking-normal text-[#FFFFFF] text-md font-["Roboto"]'>
 <p>Just got my hand on some</p>
 <p>absolutely awesome plants, and </p>
 <p>I coundn't be happier!</p>
 
  </div> 

</div>
</div>

    <div className='pl-10'>
<div className=' flex flex-col border w-sm h-auto rounded-4xl p-8 gap-3 order border-[rgba(255,255,255,0.3)] 
                  bg-[rgba(255,255,255,0.05)] backdrop-blur-md'>
 <div className='flex gap-3 items-center'>
  <img  className="w-18 h-18 border rounded-[50%]" src={girl3} alt="girl image" />
  <div className='flex flex-col gap-2'>
  <p className='text-xl text-[#FFFFFF]'>Lula Rolfson</p>
  <div className='flex gap-6'>
   <img src={star} alt="star" />
   <img src={star} alt="star" />
   <img src={star} alt="star" />
   <img src={star} alt="star" />
   <img src={halfstar} alt="star" />
 </div>
 </div>
 </div>
 <div className='flex flex-col tracking-normal text-[#FFFFFF] text-md font-["Roboto"]'>
 <p>Each one has its qown unique charm</p>
 <p>and personality , and they've  </p>
 <p>already stared brightening up my</p>
 <p>space. The vibrant colors and fresh greenery make such a huge</p> 
  <p>difference in my home</p>
 
  </div> 

</div>
</div>

      <div className='pl-10'>
<div className=' flex flex-col border w-sm h-auto rounded-4xl p-8 gap-3 order border-[rgba(255,255,255,0.3)] 
                  bg-[rgba(255,255,255,0.05)] backdrop-blur-md'>
 <div className='flex gap-3 items-center'>
  <img  className="w-18 h-24 border rounded-[50%]" src={girl4} alt="girl image" />
  <div className='flex flex-col gap-2'>
  <p className='text-xl text-[#FFFFFF]'>Carol Huels</p>
  <div className='flex gap-6'>
   <img src={star} alt="star" />
   <img src={star} alt="star" />
   <img src={star} alt="star" />
   <img src={star} alt="star" />
   <img src={halfstar} alt="star" />
 </div>
 </div>
 </div>
 <div className='flex flex-col tracking-normal text-[#FFFFFF] text-md font-["Roboto"]'>
 <p>It's like bringing a little piece of </p>
 <p>nature indoors. Definitely worth the </p>
 <p>investment- my plant collection has never looked better!</p>
 
  </div> 

</div>
</div>

    </div>
  
    

    </section> 

    <section className='w-full h-[800px] bg-[#0a120a] relative top-[-400px]'>
  <h1 className='text-white font-bold pt-8 text-5xl text-center'>Our Best o2</h1>
  <br /><br /><br /><br /><br />
  <div className='flex  justify-around gap-20  h-[500px]  border  w-[65%] mx-auto rounded-[50px] border-[rgba(255,255,255,0.3)] 
                  bg-[rgba(255,255,255,0.05)] backdrop-blur-md overflow-visible '>
    <div className='relative flex  justify-between  items-center '>
    <img  className="w-[550px] h-[550px] absolute right-[600px] -top-25 bottom-0  z-10 overflow-visible   "
    src={leaf} alt="" />
    <div className='flex flex-col pl-[320px] gap-3 '>
    <h2 className='text-[#FFFFFF] text-2xl font-medium '>We Have Small And Best o2 Plants Collection's</h2>
<div className='flex flex-col font-["Roboto"] text-[#FFFFFF] text-2xl'>
     <p>Oxygen-producing plants, often referred to as "O2</p>
      <p>plants, are those that release oxygen into the </p>
      <p>atmosphere through the process of photosynthesis." </p> 
     <br />
     <p>Many Plants can help filter out pollutants and toxins</p>
     <p> from the air, such as formaldehyde, benzene, and </p>
     <p>trichlorethylene. this makes the air cleaner and</p>
       <p>healtheir to breathe.  </p>
     </div>
     
      <button className='text-[#FFFFFF] border w-[30%] rounded-md  p-3  '>Explore</button>
     
     
     </div>

</div>
  </div> 
  <br/>
  <div className='carousel-dots'>
        <span></span>
        <span className='active'></span>
        <span></span>
      </div>   
    </section>

<footer className="w-full flex justify-center mt-18 h-[500px]">
  <div className="w-[100%] h-[500px] bottom-[] bg-[#071507] relative top-[-00px] rounded-[4px] px-[35px] py-[45px] flex justify-between items-start relative top-[-500px] ">

    {/* LEFT */}
    <div className="w-[32%]">
      <div className="flex items-center gap-[10px] mb-5">
        <img
          src={img}
          alt="logo"
          className="w-7 h-7 object-contain"
        />

        <h2 className="text-white text-[24px] font-bold">
          FloraVision.
        </h2>
      </div>

      <p className="text-[#d9d9d9] text-[13px] leading-[1.8] w-[280px] mb-[45px]">
        "From lush indoor greens to vibrant outdoor blooms,
        our plants are crafted to thrive and elevate your
        living environment."
      </p>

      <div className="flex gap-7">
        <span className="text-white text-[13px] font-semibold cursor-pointer">
          FB
        </span>

        <span className="text-white text-[13px] font-semibold cursor-pointer">
          TW
        </span>

        <span className="text-white text-[13px] font-semibold cursor-pointer">
          LI
        </span>
      </div>
    </div>

    {/* CENTER */}
    <div className="flex flex-col gap-3">
      <h3 className="text-white text-[15px] font-bold mb-3">
        Quick Link's
      </h3>

      <a href="#" className="text-[#d9d9d9] text-[13px] underline">
        Home
      </a>

      <a href="#" className="text-[#d9d9d9] text-[13px] underline">
        Types Of plant's
      </a>

      <a href="#" className="text-[#d9d9d9] text-[13px] underline">
        Contact
      </a>

      <a href="#" className="text-[#d9d9d9] text-[13px] underline">
        Privacy
      </a>
    </div>

    
    <div className="flex flex-col">
      <h3 className="text-white text-[15px] font-bold mb-5">
        For Every Update.
      </h3>

      <div className="flex items-center mb-[90px]">
        <input
          type="text"
          placeholder="Enter Email"
          className="w-[180px] h-[38px] bg-transparent border border-[#8f8f8f] outline-none px-3 text-white text-[12px]"
        />

        <button className="w-[100px] h-[38px] bg-white text-black text-[11px] font-bold">
          SUBSCRIBE
        </button>
      </div>

      <p className="text-[#d9d9d9] text-[12px]">
        FloraVision © all right reserve
      </p>
    </div>

  </div>
</footer>





        
            
        



      
    </>
  )
}

export default Home
