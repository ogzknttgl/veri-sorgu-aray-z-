import React from 'react';
import { Database, CheckCircle2 } from 'lucide-react';

const ENTITIES = ['Entity 1', 'Entity 2'];

interface EntitySidebarProps {
  selectedEntities: string[];
  onEntityToggle: (entity: string) => void;
}

const EntitySidebar: React.FC<EntitySidebarProps> = ({ selectedEntities, onEntityToggle }) => {
  return (
    <aside className="backdrop-blur-md bg-black/20 border border-white/10 p-3 flex flex-col h-full rounded-xl">
      <h2 className="text-sm font-semibold text-slate-400 mb-3 px-1">
        Entity Kaynakları
      </h2>
      <div className="flex-grow space-y-2">
        {ENTITIES.map(entity => {
          const isSelected = selectedEntities.includes(entity);
          return (
            <button
              key={entity}
              onClick={() => onEntityToggle(entity)}
              className={`w-full flex items-center gap-3 text-left p-2.5 rounded-lg transition-all duration-200 text-sm border ${
                isSelected
                  ? 'bg-blue-500/20 text-white border-blue-500/50 shadow-md'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border-transparent'
              }`}
            >
              <div className={`p-1 rounded-md transition-colors ${isSelected ? 'bg-blue-500/50' : 'bg-white/10'}`}>
                <Database size={16} />
              </div>
              <span className="flex-grow">{entity}</span>
              {isSelected && <CheckCircle2 size={18} className="text-blue-400" />}
            </button>
          )
        })}
      </div>
    </aside>
  );
};

export default EntitySidebar;
