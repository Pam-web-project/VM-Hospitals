import clipboardIcon from '@src/assets/svg/clipboardIcon.svg'
import { ABOUTUS } from '@src/features/HomePageFeatures/constants/AboutConstant'

function MedicalCare() {
  return (
    <>
      <div className='w-[280px] xl:w-[280px]  h-[140px]  xl:h-[140px] lg:w-[250px] lg:h-[120px] bg-[var(--color-primary-purple)]  rounded-3xl  shadow-lg transition-transform duration-300 hover:scale-105'>
        <div className='flex gap-3 items-center   p-2 bg-white rounded-t-3xl  '>
          <div className='w-11 h-11 flex items-center justify-center rounded-full bg-[var(--color-dark-indigo)]'>
            <img src={clipboardIcon} alt="icons" className=' w-5 h-8 rounded-full ' />
          </div>
          <div className='flex flex-col '>
            <h3 className='text-xs xl:text-[14px] lg:text-[12px] font-medium text-[var(--color-very-dark-gray)] '>{ABOUTUS.COMPONENT2_HEADING}</h3>
            <h5 className='text-xs text-[var(--color-medium-gray)]'>{ABOUTUS.COMPONENT2_SUB_HEADING}</h5>
          </div>
        </div>
        <div className='text-[var(--color-white)] px-2 py-2 '>
          <h2 className='text-md lg:text-[12px] xl:text-[14px]   font-normal tracking-widest p-2'>{ABOUTUS.COMPONENT2_TEXT}</h2>
        </div>
      </div>
      <button className="flex items-center gap-2 ml-5  px-7 py-3 bg-[var(--color-primary-purple)] text-[var(--color-white)]  rounded-full lg:text-[13px] xl:text-[14px]  transition-all duration-300 mb-5 text-md transition-transform duration-300 hover:scale-105">
        {ABOUTUS.COMPONENT2_TOUR}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    </>
  )
}

export default MedicalCare