import BtnIcon1 from '@src/assets/svg/BtnIcon1.svg';
import BtnIcon2 from '@src/assets/svg/BtnIcon2.svg';
import BtnIcon3 from '@src/assets/svg/BtnIcon3.svg';
import CountUp from 'react-countup';

function Button() {
  return (
    <div className='flex gap-3 mb-5'>
      <button className='w-[60px] h-[25px] bg-[var(--color-cool-toned-lavender-gray)] text-[var(--color-very-dark-gray)] flex items-center justify-evenly text-[12px] rounded-full transition-transform duration-300 hover:scale-110'>
        <img src={BtnIcon1} alt="BtnIcons1" className='w-[15px]' />
        <CountUp end={50} duration={6} suffix="+" />
      </button>
      
      <button className='w-[70px] h-[25px] bg-[var(--color-cool-toned-lavender-gray)] text-[var(--color-very-dark-gray)] flex items-center justify-evenly text-[12px] rounded-full transition-transform duration-300 hover:scale-110'>
        <img src={BtnIcon2} alt="BtnIcons2" className='w-[15px]' />
        <CountUp end={500} duration={6} suffix="K+" />
      </button>
      
      <button className='w-[70px] h-[25px] bg-[var(--color-cool-toned-lavender-gray)] text-[var(--color-very-dark-gray)] flex items-center justify-evenly text-[12px] rounded-full transition-transform duration-300 hover:scale-110'>
        <img src={BtnIcon3} alt="BtnIcons3" className='w-[15px]' />
        <CountUp end={20} duration={6} suffix="K+" />
      </button>
    </div>
  );
}

export default Button;
