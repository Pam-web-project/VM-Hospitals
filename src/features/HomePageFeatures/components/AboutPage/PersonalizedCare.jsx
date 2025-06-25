import plusIcon from '@src/assets/svg/plusIcon.svg'
import { ABOUTUS } from '@src/features/HomePageFeatures/constants/AboutConstant'

function PersonalizedCare() {
  return (
    <>
      <div className="flex flex-col sm:flex-row flex-wrap gap-5 justify-center sm:justify-start w-full px-4 ">
        <div className="flex items-start sm:items-center justify-between gap-4 w-full sm:w-[350px] min-h-[80px] sm:h-[80px] rounded-4xl  lg:w-[300px]  bg-white shadow-md transition-transform duration-300 hover:scale-105 px-4 py-3">
          <div className="flex flex-col gap-1 text-wrap break-words whitespace-normal w-full">
            <h2 className="text-sm sm:text-base md:text-lg lg:text-[14px] font-medium text-[var(--color-very-dark-gray)] leading-tight">
              {ABOUTUS.COMPONENT3_BTN1_HEADING}
            </h2>
            <h5 className="text-xs lg:text-xs sm:text-sm text-[var(--color-medium-gray)] leading-snug">
              {ABOUTUS.COMPONENT3_BTN1_SUB_HEADING}
            </h5>
          </div>
          <div className="w-10 h-10 shrink-0 rounded-full bg-gray-300 flex items-center justify-center"></div>
        </div>
        <div className="flex items-start sm:items-center justify-between gap-4 w-full sm:w-[400px] min-h-[80px] sm:h-[80px] rounded-4xl  lg:w-[360px] bg-white shadow-md transition-transform duration-300 hover:scale-105 px-4 py-3">
          <div className="flex flex-col gap-1 text-wrap break-words whitespace-normal w-full">
            <h2 className="text-sm sm:text-base md:text-lg lg:text-[14px] font-medium text-[var(--color-very-dark-gray)] leading-tight">
              {ABOUTUS.COMPONENT3_BTN2_HEADING}
            </h2>
            <h5 className="text-xs sm:text-sm lg:text-xs text-[var(--color-medium-gray)] leading-snug">
              {ABOUTUS.COMPONENT3_BTN2_SUB_HEADING}
            </h5>
          </div>
          <div className="flex -space-x-3 shrink-0">
            <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center z-0"></div>
            <div className="w-10 h-10 rounded-full bg-[var(--color-dark-indigo)] flex items-center justify-center z-10">
              <img src={plusIcon} alt="plusIcon" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default PersonalizedCare