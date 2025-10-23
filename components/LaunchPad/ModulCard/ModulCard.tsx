import Link from 'next/link'
import type React from 'react'
import { IoMdStar, IoMdStarOutline } from 'react-icons/io';

interface ModulCardProps {
    module: {
        id: number | string;
        link: string;
        icon: React.ReactNode;
        title: string;
        subtitle: string;
        category?: string[];
        own?: boolean
    };
}

const ModulCard: React.FC<ModulCardProps> = ({ module }) => {
    return (
        <Link href={module.link} className="block min-h-[10rem] shadow-sm bg-gradient-to-t from-bg border-border-muted hover:border-t-border-highlight border dark:border-border dark:hover:border-t-bg-lighter from-60% hover:from-30% hover:shadow-md transition-all to-bg-light rounded-2xl p-4 py-4 relative">

            {module.own != undefined && (
                <div className={`absolute right-1.5 top-1.5 h-8 w-8 flex items-center justify-center rounded-full 
                border-2 ${module.own ? 'border-warning' : 'border-strong'} 
                `}>
                    {
                        module.own ? (
                            <IoMdStar className='text-warning' />
                        ) : (
                            <IoMdStarOutline className='' />                        )
                    }
                </div>
            )}

            {/* Header with icon and title */}
            <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`w-12 h-12 flex items-center justify-center rounded-xl flex-shrink-0 
                    bg-primary/5 text-primary p-2 text-3xl`}>
                    {module.icon}
                </div>

                {/* Title section */}
                <div className='w-full'>
                    <div className="flex-1 w-full">
                        <div>
                            <h1 className="text-lg w-[85%] font-bold mb-2 leading-tight flex-1">
                                {module.title}
                            </h1>

                        </div>
                        <p className="text-base">
                            {module.subtitle}
                        </p>
                    </div>

                    {
                        module.category &&
                    <div className="flex flex-wrap gap-3 mt-2">
                        {module.category.map((cat, catIndex) => (
                            <div key={catIndex} className={`${catIndex == 0 ? 'border-2 border-strong bg-inset' : 'bg-inset'} flex flex-col gap-1 rounded-2xl p-1 px-2`}>
                                <span className="text-sm font-semibold">{cat}</span>
                            </div>
                        ))}
                    </div>
                    }
                </div>
                {/* Footer */}
            </div>
        </Link>
    )
}

export default ModulCard