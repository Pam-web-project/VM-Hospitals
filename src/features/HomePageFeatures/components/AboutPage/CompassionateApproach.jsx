import headerIcon from '@src/assets/svg/headerIcon.svg'
import { ABOUTUS } from '@src/features/HomePageFeatures/constants/AboutConstant'


function CompassionateApproach() {
  return (
    <>
  <div className="w-full">
  <div className="w-full max-w-[380px] sm:max-w-[380px] md:max-w-[400px] lg:max-w-[480px] flex items-center py-2 px-3 rounded-full gap-4 bg-[var(--color-primary-purple)] shadow-lg transition-transform duration-300 hover:scale-105 mx-auto sm:mx-0">
    {/* Icon */}
    <div className="w-[35px] h-[35px] sm:w-[40px] sm:h-[40px] rounded-full bg-white flex items-center justify-center">
      <img src={headerIcon} alt="icon" className="w-[18px] sm:w-[20px]" />
    </div>

    {/* Text */}
    <div className="flex flex-col space-y-0.5 sm:space-y-1 px-2">
      <h2 className="text-[var(--color-white)] text-[13px] sm:text-[14px] lg:text-[16px] font-medium tracking-widest">
        {ABOUTUS.COMPONENT1_HEADING}
      </h2>
      <h4 className="text-[#DEDEDE] text-[11px] sm:text-[12px] font-light">
        {ABOUTUS.COMPONENT1_SUB_HEADING}
      </h4>
    </div>
  </div>
</div>

    </>

  )
}

export default CompassionateApproach