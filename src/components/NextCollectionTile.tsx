import { ArrowRight } from 'lucide-react';

export function NextCollectionTile() {
  return (
    <div className="bg-ink rounded-xl p-4 sm:p-5 flex flex-col justify-between h-[120px] aspect-[4/3] group cursor-pointer overflow-hidden relative">
      {/* Background image hover effect */}
      <img 
        src="https://images.unsplash.com/photo-1596870230751-eb104b145b22?w=400&auto=format&fit=crop&q=60" 
        alt="Next collection"
        className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-500 scale-105 group-hover:scale-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent"></div>
      
      <div className="relative z-10 hidden sm:block">
        {/* Placeholder for top content if needed */}
      </div>
      
      <div className="relative z-10 flex items-end justify-between mt-auto">
        <p className="text-white text-xs sm:text-sm font-medium pr-2">next collection</p>
        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center transform group-hover:translate-x-1 transition-transform duration-300">
          <ArrowRight className="w-3.5 h-3.5 text-white" />
        </div>
      </div>
    </div>
  );
}
