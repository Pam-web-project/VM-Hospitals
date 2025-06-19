import headerIcon from '@src/assets/svg/headerIcon.svg'
import { ABOUTUS } from '@src/features/HomePageFeatures/constants/AboutConstant'


function CompassionateApproach() {
  return (
    <>
      <div>
        <div className='max-w-[400px]  flex items-center py-2 px-2 mt-3 rounded-full gap-5 bg-[#8E44AD] shadow-lg transition-transform duration-300 hover:scale-105'>
          <div className='w-[50px] h-[50px] rounded-full bg-white flex items-center justify-center'>
            <img src={headerIcon} alt="icon" />
          </div>
          <div className='flex flex-col space-y-1 px-3'>
            <h2 className='text-white font-medium text-xl'>{ABOUTUS.COMPONENT1_HEADING}</h2>
            <h4 className='text-white font-light text-sm'>{ABOUTUS.COMPONENT1_SUB_HEADING}</h4>
          </div>
        </div>
      </div>
    </>

  )
}

export default CompassionateApproach