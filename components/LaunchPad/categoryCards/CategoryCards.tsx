import type React from 'react'
import { FiGlobe } from "react-icons/fi";
import { LuShieldCheck } from "react-icons/lu";
import { SlLayers } from "react-icons/sl";

const cards = [
    {
      icon: <LuShieldCheck />,
      title: "GRC",
      subtitle: "Governance, Risk & Compliance",
      modules: "6 modules",
      bgColor: "bg-brand-light",
      borderColor: "border-accent",
      textColor: "text-accent"
    },
    {
      icon: <FiGlobe />,
      title: "Sustainability",
      subtitle: "ESG reporting & performance",
      modules: "10 modules",
      bgColor: "bg-success-soft",
      borderColor: "border-success",
      textColor: "text-success"
    },
    {
      icon: <SlLayers />,
      title: "Supply & Resilience",
      subtitle: "Continuity & supply chain",
      modules: "4 modules",
      bgColor: "bg-warning-soft",
      borderColor: "border-warning",
      textColor: "text-warning"
    }
  ];


interface CategoryCardsProps {
  setActiveCategory: (category: string | null) => void;
}

const CategoryCards: React.FC<CategoryCardsProps> = ({ setActiveCategory }) => {
  return (
    <div className="flex flex-wrap gap-6">
      {cards.map((card, index) => {
        const IconComponent = card.icon;
        return (
          <button
            key={index}
            title={card.title}
            className={`${card.bgColor} flex-1 min-w-80 p-6 rounded-xl border-2 ${card.borderColor} transition-all duration-200 hover:shadow-lg cursor-pointer`}
            onClick={() => setActiveCategory(card.title)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div 
                  className={`${card.textColor} p-2 rounded-lg bg-page shadow-sm`}
                >
                  {IconComponent}
                </div>
                <div>
                  <h3 className="text-xl font-semibold">
                    {card.title}
                  </h3>
                </div>
              </div>
            </div>
            
            <div className="space-y-2 text-start">
              <p className="text-sm font-medium">
                {card.subtitle}
              </p>
              <p className="text-sm opacity-75">
                {card.modules}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  )
}

export default CategoryCards