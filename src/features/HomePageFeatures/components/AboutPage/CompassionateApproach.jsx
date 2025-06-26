import headerIcon from '@src/assets/svg/headerIcon.svg'
import { ABOUTUS } from '@src/features/HomePageFeatures/constants/AboutConstant'

function CompassionateApproach() {
  return (
    <>
      <div className="max-w-full  ">
        <div className="w-full max-w-[350px] sm:max-w-[320px] md:max-w-[400px] lg:min-w-[300px] xl:max-w-[500px] 2xl:max-w-[520px] flex items-center py-2 px-3 rounded-full gap-4 bg-[var(--color-primary-purple)] shadow-lg transition-transform duration-300 hover:scale-105 mx-auto sm:mx-0">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
            <img
              src={headerIcon}
              alt="icon"
              className="w-4 h-4 object-contain"
            />
          </div>
          <div className="flex flex-col space-y-0.5 sm:space-y-1 px-2 ">
            <h2 className="text-[15px] sm:text-base md:text-[14px] lg:text-[13px] xl:text-[15px] text-[var(--color-white)] font-medium tracking-widest">
              {ABOUTUS.COMPONENT1_HEADING}
            </h2>
            <h4 className="text-[11px] sm:text-[10px] md:text-[11px] lg:text-[12px] xl:text-[12px] text-[var(--color-light-gray)] font-light">
              {ABOUTUS.COMPONENT1_SUB_HEADING}
            </h4>
          </div>
        </div>
      </div>
    </>
  )
}
export default CompassionateApproach