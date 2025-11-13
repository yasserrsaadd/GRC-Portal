import Link from 'next/link';
import type React from 'react';
import { IoMdStar, IoMdStarOutline } from 'react-icons/io';

interface ModulCardProps {
  module: {
    id: number | string;
    link: string;
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    category?: string[];
    fullCategoryNames?: string[];
    own?: boolean
  };
}

// Function to get color classes based on category
const getCategoryColors = (fullCategoryNames?: string[]) => {
  if (!fullCategoryNames || fullCategoryNames.length === 0) {
    return {
      bg: 'bg-primary/5',
      text: 'text-primary',
      border: 'border-primary/20'
    };
  }

  // Check for GRC
  if (fullCategoryNames.includes('GRC')) {
    return {
      bg: 'bg-primary/10',
      text: 'text-primary',
      border: 'border-primary/30'
    };
  }

  // Check for Sustainability
  if (fullCategoryNames.includes('Sustainability')) {
    return {
      bg: 'bg-success/10',
      text: 'text-success',
      border: 'border-success/30'
    };
  }

  // Check for Supply & Resilience
  if (fullCategoryNames.includes('Supply & Resilience')) {
    return {
      bg: 'bg-warning/10',
      text: 'text-warning',
      border: 'border-warning/30'
    };
  }

  // Default fallback
  return {
    bg: 'bg-primary/5',
    text: 'text-primary',
    border: 'border-primary/20'
  };
};

const ModulCard: React.FC<ModulCardProps> = ({ module }) => {
  const colors = getCategoryColors(module.fullCategoryNames);
  return (
    <div>
      <Link
        href={module.link}
        className={`block min-h-[10rem] shadow-sm ${colors.bg} border-2 ${colors.border} hover:shadow-xl rounded-2xl p-4 relative transition-all duration-200 ease-out`}
        style={{
          transformStyle: 'preserve-3d',
          transform: 'translateZ(0)',
          transition: 'transform 200ms ease-out, box-shadow 200ms ease-out, border-color 200ms ease-out',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.02) translateY(-8px) rotateX(2deg)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateZ(0)';
        }}
      >

        {module.own != undefined && (
          <div className={`absolute right-2 top-2 h-8 w-8 flex items-center justify-center rounded-full 
                border-2 ${module.own ? 'border-warning' : 'border-border-strong'} 
                `}>
            {
              module.own ? (
                <IoMdStar className='text-warning' />
              ) : (
                <IoMdStarOutline className='' />)
            }
          </div>
        )}

        {/* Header with icon and title */}
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div className={`w-12 h-12 flex items-center justify-center rounded-xl flex-shrink-0 
                    bg-background text-primary p-2 text-3xl`}>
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
                  <div key={catIndex} className={`${catIndex == 0 ? 'border-2 border-border-strong' : 'bg-muted'} flex flex-col gap-1 rounded-2xl p-1 px-2`}>
                    <span className="text-sm font-semibold">{cat}</span>
                  </div>
                ))}
              </div>
            }
          </div>
          {/* Footer */}
        </div>
      </Link>
    </div>
  )
}

export default ModulCard