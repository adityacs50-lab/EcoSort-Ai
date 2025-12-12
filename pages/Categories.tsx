import React from 'react';
import { Recycle, Leaf, Trash2, AlertTriangle, HeartHandshake, AlertCircle } from 'lucide-react';

interface CategoryCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  examples: string[];
  colorTheme: {
    bg: string;
    border: string;
    iconBg: string;
    text: string;
  };
}

const CategoryCard: React.FC<CategoryCardProps> = ({ icon, title, description, examples, colorTheme }) => (
  <div className={`bg-white rounded-3xl p-8 border ${colorTheme.border} shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col`}>
    <div className={`w-14 h-14 ${colorTheme.iconBg} rounded-2xl flex items-center justify-center ${colorTheme.text} mb-6`}>
      {icon}
    </div>
    <h3 className="text-2xl font-heading font-bold text-slate-800 mb-3">{title}</h3>
    <p className="text-slate-500 mb-6 leading-relaxed flex-grow">{description}</p>
    
    <div className={`rounded-xl ${colorTheme.bg} p-4`}>
      <span className={`text-xs font-bold uppercase tracking-wider ${colorTheme.text} block mb-2`}>Common Items</span>
      <div className="flex flex-wrap gap-2">
        {examples.map((item, idx) => (
          <span key={idx} className="bg-white px-3 py-1 rounded-md text-xs font-medium text-slate-600 shadow-sm border border-black/5">
            {item}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export const Categories: React.FC = () => {
  const categories = [
    {
      title: "Recycling",
      description: "Materials that can be processed and remanufactured into new products. These items must be clean and dry.",
      icon: <Recycle size={28} />,
      examples: ["Plastic Bottles (PET)", "Glass Jars", "Aluminum Cans", "Cardboard Boxes", "Paper"],
      colorTheme: { bg: 'bg-blue-50', border: 'border-blue-100', iconBg: 'bg-blue-100', text: 'text-blue-600' }
    },
    {
      title: "Compost",
      description: "Organic matter that decomposes naturally. Composting enriches soil and reduces methane emissions from landfills.",
      icon: <Leaf size={28} />,
      examples: ["Fruit Peels", "Vegetable Scraps", "Coffee Grounds", "Eggshells", "Yard Trimmings"],
      colorTheme: { bg: 'bg-green-50', border: 'border-green-100', iconBg: 'bg-green-100', text: 'text-green-600' }
    },
    {
      title: "Trash / Landfill",
      description: "Items that cannot be recycled or composted. This is the last resort for waste disposal.",
      icon: <Trash2 size={28} />,
      examples: ["Styrofoam", "Chip Bags", "Diapers", "Broken Ceramics", "Dirty Food Wrappers"],
      colorTheme: { bg: 'bg-slate-50', border: 'border-slate-200', iconBg: 'bg-slate-100', text: 'text-slate-600' }
    },
    {
      title: "Hazardous Waste",
      description: "Materials that are dangerous to human health or the environment. Never place these in regular bins.",
      icon: <AlertTriangle size={28} />,
      examples: ["Batteries", "Paints", "Motor Oil", "Fluorescent Bulbs", "Cleaning Chemicals"],
      colorTheme: { bg: 'bg-red-50', border: 'border-red-100', iconBg: 'bg-red-100', text: 'text-red-600' }
    },
    {
      title: "E-Waste",
      description: "Electronic products nearing the end of their useful life. Many contain valuable metals and toxic components.",
      icon: <AlertCircle size={28} />,
      examples: ["Old Phones", "Laptops", "Printer Cartridges", "Cables", "Chargers"],
      colorTheme: { bg: 'bg-orange-50', border: 'border-orange-100', iconBg: 'bg-orange-100', text: 'text-orange-600' }
    },
    {
      title: "Donation",
      description: "Items that are still in good condition and can be reused by others, extending their lifecycle.",
      icon: <HeartHandshake size={28} />,
      examples: ["Clothing", "Books", "Furniture", "Toys", "Kitchenware"],
      colorTheme: { bg: 'bg-purple-50', border: 'border-purple-100', iconBg: 'bg-purple-100', text: 'text-purple-600' }
    },
  ];

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-heading font-bold text-slate-800 mb-4">Supported Categories</h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          EcoSort Vision can identify and sort a wide variety of household waste items. Explore the categories below to understand what belongs where.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 desktop-sm:grid-cols-3 gap-8">
        {categories.map((cat, index) => (
          <CategoryCard key={index} {...cat} />
        ))}
      </div>
      
      <div className="mt-16 text-center p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
         <h3 className="text-xl font-bold text-slate-800 mb-2">Not sure about an item?</h3>
         <p className="text-slate-500 mb-6">Our AI is constantly learning new items. When in doubt, snap a picture!</p>
         <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="px-6 py-2 bg-emerald-100 text-emerald-700 font-semibold rounded-full hover:bg-emerald-200 transition-colors">
            Back to Scanner
         </button>
      </div>
    </div>
  );
};