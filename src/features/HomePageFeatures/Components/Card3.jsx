import React from 'react'
import { Search } from 'lucide-react';
import {HERO_PAGE} from "../../HomePageFeatures/constants/constants";
function Card3() {
  return (
    <div className='absolute top-[4%] left-[2%] -z-20 flex w-fit gap-4  py-4 px-2 rounded-4xl bg-white shadow-xl cursor-pointer hover:scale-110 transition duration-300 ease-in-out'>
      <Search style={{color: "rgba(129, 45, 164, 1)", height: '30px', width: '30px' }}/>
      <div>
        <p className='text-sm'>{HERO_PAGE.DOCTORS}</p>
        <p className='text-xs' style={{ color: "rgba(64, 64, 64, 1)" }} >{HERO_PAGE.CARE}</p>
      </div>
    </div>
  )
}

export default Card3
