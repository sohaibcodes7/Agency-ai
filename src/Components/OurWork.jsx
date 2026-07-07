import React from 'react';
import assets from '../assets/assets';
import Title from './Title';

const workData = [
    {
        title: 'Mobile app marketing',
        description: 'We turn bold ideas into powerful digital solutions that connect, engage...',
        image: assets.work_mobile_app,
    },
    {
        title: 'Dashboard management',
        description: 'We help you execute your plan and deliver results.',
        image: assets.work_dashboard_management,
    },
    {
        title: 'Fitness app promotion',
        description: 'We help you create a marketing strategy that drives results.',
        image: assets.work_fitness_app,
    },
];

const OurWork = () => {
    return (
        <div
            id="our-work"
            className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
        >
            <Title
                title="Our latest work"
                desc="From strategy to execution, we craft digital solutions that move your business forward."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
                {workData.map((work, index) => (
                    <div
                        key={index}
                        className="hover:scale-105 transition-all duration-500 cursor-pointer"
                    >
                        <img
                            src={work.image}
                            alt={work.title}
                            className="w-full rounded-xl"
                        />

                        <h3 className="mt-3 mb-2 text-lg font-semibold">
                            {work.title}
                        </h3>

                        <p className="text-sm opacity-60">
                            {work.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OurWork;