import React from 'react';

const SimpleBarChart = ({ data, color = "bg-blue-600" }) => {
  const max = Math.max(...data.map(d => d.value));
  
  return (
    <div className="w-full mt-4">
      {/* Container for the bars */}
      <div className="flex items-end justify-between h-40 gap-3">
        {data.map((d, i) => (
          <div key={i} className="flex flex-col items-center justify-end w-full h-full group">
             
             {/* The Bar Track (Light Gray Background) */}
             <div className="relative w-full h-full bg-slate-100 rounded-t-lg overflow-hidden flex items-end">
                
                {/* The Actual Colored Bar */}
                <div 
                  className={`w-full rounded-t-lg transition-all duration-700 ease-out ${color} group-hover:bg-blue-700`}
                  style={{ height: `${(d.value / max) * 100}%` }}
                >
                  {/* Tooltip on Hover */}
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs font-bold py-1 px-2 rounded transition-opacity whitespace-nowrap z-10">
                    {d.value} Projects
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                  </div>
                </div>
             </div>

             {/* Label below the bar */}
             <span className="text-xs font-semibold text-gray-500 mt-2 uppercase tracking-wide">
               {d.label}
             </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SimpleBarChart;