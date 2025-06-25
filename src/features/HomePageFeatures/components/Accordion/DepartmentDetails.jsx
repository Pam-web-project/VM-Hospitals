import React from 'react'
import DEPARTMENTS from '@src/features/HomePageFeatures/constants/departments'
import { useParams } from 'react-router-dom'

function DepartmentDetails() {
    const { title } = useParams()
    const department = DEPARTMENTS.find(dept => dept.title === String(title));

    return (
        <div className='flex justify-center px-2'>
            <div className='grid grid-cols-1 lg:grid-cols-[1fr_3fr] gap-6 mb-15 px-5 py-8 md:py-10 items-center w-full max-w-[1440px] border border-[var(--color-departments-card-hover)] rounded-2xl'>
                <div className='flex justify-center'>
                    <img
                        className='bg-gradient-to-br from-[var(--color-primary-purple)] to-[var(--color-medium-light-purple)] p-10 md:px-20 md:py-10 rounded-xl max-w-full h-auto'
                        src={department.icons}
                        alt={department.title}
                    />
                </div>
                <div className='flex flex-col gap-3'>
                    <p className='text-[var(--color-secondary-purple)] text-xl md:text-2xl font-semibold text-center lg:text-left'>
                        {department.title.charAt(0).toUpperCase() + title.slice(1)}
                    </p>
                    <p className='text-[var(--color-departments-sub-text)] text-sm md:text-base'>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Earum possimus vero, non accusamus amet, itaque veritatis unde reiciendis minus ipsa quis numquam. Id laborum facilis, soluta odit libero, quis incidunt voluptate nulla sit eligendi quae impedit eum similique veritatis doloribus. Quam inventore nihil commodi sequi, fugiat ducimus omnis, repudiandae id consequatur itaque odit, distinctio porro aspernatur esse. Sed commodi nobis sunt molestiae laboriosam cumque voluptate earum magnam, reprehenderit blanditiis? Sit ullam ducimus nulla facere itaque in officia saepe iste molestiae inventore animi quod maiores, nesciunt velit necessitatibus maxime sapiente consequuntur numquam iure totam dolores accusantium optio! Ipsum facere expedita perspiciatis.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default DepartmentDetails
