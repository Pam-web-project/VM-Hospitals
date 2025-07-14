import React, { useEffect } from 'react'
import DEPARTMENTS from '@src/features/HomePageFeatures/constants/departments'
import { useParams } from 'react-router-dom'

function DepartmentDetails() {
    const { title } = useParams()
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, []);
    const department = DEPARTMENTS.find(dept => dept.title === String(title));

    return (
        <div className='flex justify-center px-2 mt-10'>
            <div className='grid grid-cols-1 lg:grid-cols-[1fr_3fr] gap-6 mb-15 px-5 py-8 md:py-10 items-center w-full max-w-[1440px] border border-[var(--color-departments-card-hover)] rounded-2xl'>
                <div className='flex justify-center invert'>
                    <img
                        className='bg-gradient-to-br w-75 from-[var(--color-primary-purple-invert)] to-[var(--color-medium-light-purple-invert)] p-10 md:px-20 md:py-10 rounded-xl max-w-full h-auto'
                        src={department.icons}
                        alt={department.title}
                    />
                </div>
                <div className='flex flex-col gap-3'>
                    <p className='text-[var(--color-secondary-purple)] text-xl md:text-2xl font-semibold text-center lg:text-left'>
                        {department.title.charAt(0).toUpperCase() + title.slice(1)}
                    </p>
                    <p className='text-[var(--color-departments-sub-text)] text-sm md:text-base'>
                        {department.description}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default DepartmentDetails
