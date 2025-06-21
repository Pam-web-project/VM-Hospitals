import React from 'react'
import plusIcon from '@src/assets/svg/plusIcon.svg'
import { ABOUTUS } from '@src/features/HomePageFeatures/constants/AboutConstant'

function PersonalizedCare() {
  return (
    <>
      <div className="flex items-center justify-evenly gap-3 w-[300px]  h-[80px] rounded-4xl  bg-white shadow-md transition-transform duration-300 hover:scale-105">
        <div className='flex flex-col gap-2'>
          <h2 className="text-lg font-normal text-[#222222]">{ABOUTUS.COMPONENT3_BTN1_HEADING}</h2>
          <h5 className="text-xs text-[#878787]">{ABOUTUS.COMPONENT3_BTN1_SUB_HEADING}</h5>
        </div>
        <div className="w-[40px] h-[40px] rounded-full bg-gray-300 flex items-center justify-center">
        </div>
      </div>
      <div className="flex items-center justify-evenly gap-3 w-[400px] h-[80px]  rounded-4xl   bg-white shadow-md mt-5 transition-transform duration-300 hover:scale-105">
        <div className='flex flex-col gap-2'>
          <h2 className="text-lg font-normal text-[#222222]">{ABOUTUS.COMPONENT3_BTN2_HEADING}</h2>
          <h5 className="text-xs text-[#878787]">{ABOUTUS.COMPONENT3_BTN2_SUB_HEADING}</h5>
        </div>
        <div className='flex -space-x-3'>
          <div className="w-[40px] h-[40px] rounded-full bg-gray-300 flex items-center justify-center z-0">
          </div>
          <div className="w-[40px] h-[40px] rounded-full bg-[#252557] flex items-center justify-center z-10 ">
            <img src={plusIcon} alt="plusIcon" />
          </div>
        </div>
      </div>
    </>
  )
}

export default PersonalizedCare