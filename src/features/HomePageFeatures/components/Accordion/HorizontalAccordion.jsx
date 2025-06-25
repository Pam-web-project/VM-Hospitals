    import { useState } from "react";
    import { motion, AnimatePresence } from "framer-motion";
    import DEPARTMENTS from "@src/features/HomePageFeatures/constants/departments";
    import { CONTENT } from "@src/features/HomePageFeatures/constants/constants";
    import Button from "@src/components/common/Button";
    import { useNavigate } from "react-router-dom";

    export default function HorizontalAccordion() {
        const [activeId, setActiveId] = useState(1);
        const navigate = useNavigate();

        const handleClick = (id) => {
            setActiveId(id);
        };

        return (
            <div id="departments" className="section-offset">
                <div
                    id="departments"
                    data-aos="fade-up"
                    className="flex w-full justify-center px-4 my-4 font-poppins"
                >
                    <div className="flex flex-col items-center gap-6 justify-center min-h-screen w-full lg:w-[85vw] max-w-[1440px]">
                        <div className="flex flex-col gap-7 self-start px-2">
                            <div className="text-[var(--color-top-line)] h-[1px] w-28 border"></div>
                            <p className="text-xl sm:text-2xl lg:text-3xl text-[var(--color-departments-main-text)] font-semibold">
                                {CONTENT.DEPARTMENTS}
                            </p>
                            <p className="text-xl text-[var(--color-secondary-purple)] sm:text-2xl lg:text-3xl font-bold">
                                {CONTENT.SOME_CONTENT}
                            </p>
                        </div>

                        <div className="flex overflow-x-auto lg:overflow-visible w-full px-1 mb-12">
                            <div className="flex flex-col lg:flex-row w-full h-170 lg:h-[580px] overflow-hidden rounded-xl border border-[var(--color-accordion-border)] bg-white">
                                {DEPARTMENTS.map((dept) => {
                                    const isActive = dept.id === activeId;
                                    return (
                                        <motion.div
                                            key={dept.id}
                                            layout
                                            transition={{ duration: 0.6, ease: "easeInOut" }}
                                            onClick={() => handleClick(dept.id)}
                                            className={`group cursor-pointer relative overflow-hidden 
                                            ${isActive ? "flex-[4]" : "flex-[0.4]"} 
                                            transition-all duration-800 ease-in-out 
                                            border-b lg:border-b-0 lg:border-r border-[var(--color-accordion-tab-border)]
                                            h-[80px] lg:h-full`}
                                        >
                                            <div className="flex lg:flex-col justify-between h-full bg-white hover:bg-[var(--color-accordion-tab-hover)] text-white px-2 py-4 transition-colors duration-500 ease-in-out">
                                                <div className="text-center text-lg lg:text-2xl writing-vertical mt-2 text-[var(--color-secondary-purple)]">
                                                    {dept.id < 10 ? `0${dept.id}` : dept.id}
                                                </div>
                                                <div className="text-center text-[var(--color-secondary-purple)] mt-1 lg:mt-2 text-[18px] lg:-rotate-90 -translate-y-7.5">
                                                    {dept.title}
                                                </div>
                                            </div>

                                            <AnimatePresence>
                                                {isActive && (
                                                    <motion.div
                                                        key={`content-${dept.id}`}
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        exit={{ opacity: 0 }}
                                                        transition={{ duration: 0.5 }}
                                                        className="absolute top-0 left-0 w-full  h-auto lg:h-full bg-white text-white p-4 sm:p-5 lg:p-6 flex flex-col justify-between"
                                                    >
                                                        <div>
                                                            <h2 className="text-xl lg:text-2xl mb-1 text-[var(--color-secondary-purple)]">
                                                                0{dept.id}
                                                            </h2>
                                                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                                                                <div className="flex-1">
                                                                    <h1 className="text-lg lg:text-2xl text-[var(--color-departments-main-text)] mb-2 lg:mb-4">
                                                                        {dept.title.charAt(0).toUpperCase() + dept.title.slice(1)}
                                                                    </h1>
                                                                    <p className="text-xs lg:text-sm text-[var(--color-departments-sub-text)] mr-10 mb-2 lg:mb-4">
                                                                        {dept.description}
                                                                    </p>
                                                                </div>
                                                                <Button
                                                                    title="View Departments"
                                                                    className="w-50 rounded-full bg-[var(--color-secondary-purple)] hover:bg-[var(--color-button-hover)] hover:shadow-lg transition duration-300"
                                                                    onClick = {() => navigate('/departments')}
                                                                />
                                                            </div>
                                                        </div>

                                                        <img
                                                            src={dept.image}
                                                            alt={dept.title}
                                                            className="rounded-md mt-3 w-full object-cover max-h-52 sm:max-h-60 lg:max-h-90"
                                                        />
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>  
                </div>
            </div>
        );
    }
