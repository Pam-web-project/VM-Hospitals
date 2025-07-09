import React, { useEffect } from 'react'
import DEPARTMENTS from '@src/features/HomePageFeatures/constants/departments'
import Button from '@src/components/common/Button'
import { useNavigate } from 'react-router-dom'

function DepartmentSection() {
    const navigate = useNavigate()
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);
    return (
        <div className='flex justify-center w-full px-4 mt-10'>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-15 w-[85vw] max-w-[1440px]'>
                {DEPARTMENTS.map((dept) => {
                    return (
                        <div key={dept.id} className="card bg-base-100 w-full mx-auto border border-[var(--color-departments-card-hover)]">
                            <figure className="px-6 pt-8 invert">
                                <img
                                    src={dept.icons}
                                    alt="Department Icon"
                                    className="w-full max-h-60 object-contain rounded-xl bg-gradient-to-br from-[var(--color-primary-purple-invert)] to-[var(--color-medium-light-purple-invert)] p-10"
                                />
                            </figure>
                            <div className="card-body items-center text-center gap-5">
                                <h2 className="card-title text-xl md:text-2xl text-[var(--color-departments-main-text)]">
                                    {dept.title.charAt(0).toUpperCase() + dept.title.slice(1)}
                                </h2>
                                <div className="card-actions">
                                    <Button
                                        title="View Details"
                                        className='rounded transition duration-300 bg-[var(--color-secondary-purple)] hover:bg-[var(--color-button-hover)] hover:shadow-lg'
                                        onClick={() => navigate(`/departments/${dept.title}`)}
                                    />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    )
}

export default DepartmentSection;
