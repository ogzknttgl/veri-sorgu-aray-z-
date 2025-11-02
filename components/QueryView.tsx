import React, { useState } from 'react';
import { QueryOptions } from '../types';
import { ChevronDown, Send } from 'lucide-react';

interface QueryViewProps {
  selectedEntities: string[];
  onStartQuery: (options: QueryOptions) => void;
}

const QUERY_MODES = ['Hızlı Tarama', 'Detaylı Analiz', 'Özet Rapor'];
const QUERY_TYPES = ['Standart SQL', 'Grafik Sorgu', 'Doğal Dil'];

const QueryView: React.FC<QueryViewProps> = ({ selectedEntities, onStartQuery }) => {
  const [queryMode, setQueryMode] = useState<string>(QUERY_MODES[0]);
  const [queryType, setQueryType] = useState<string>(QUERY_TYPES[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedEntities.length > 0) {
      onStartQuery({
        entities: selectedEntities,
        mode: queryMode,
        type: queryType,
      });
    }
  };

  const isQueryReady = selectedEntities.length > 0;

  const SelectInput: React.FC<{id: string, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void, options: string[]}> = ({ id, label, value, onChange, options }) => (
    <div className="relative">
      <label htmlFor={id} className="block text-xs font-medium text-slate-400 mb-1">{label}</label>
      <select
        id={id}
        value={value}
        onChange={onChange}
        className="appearance-none bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-200 outline-none w-full md:w-48 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
      >
        {options.map(opt => <option key={opt} className="bg-slate-800">{opt}</option>)}
      </select>
      <ChevronDown size={16} className="absolute right-3 top-[33px] text-slate-500 pointer-events-none" />
    </div>
  );

  return (
      <div className="flex flex-col w-full h-full gap-4">
        <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-4 p-4 backdrop-blur-md bg-black/20 border border-white/10 rounded-xl">
            <SelectInput id="query-mode" label="Sorgu Modu" value={queryMode} onChange={e => setQueryMode(e.target.value)} options={QUERY_MODES} />
            <SelectInput id="query-type" label="Sorgu Türü" value={queryType} onChange={e => setQueryType(e.target.value)} options={QUERY_TYPES} />
          
            <button
              type="submit"
              disabled={!isQueryReady}
              className={`ml-auto flex items-center gap-2 px-4 py-2 border text-sm font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 ${
                isQueryReady
                  ? 'bg-blue-600 text-white border-blue-500/50 shadow-lg shadow-blue-600/20'
                  : 'bg-slate-700/50 text-slate-400 border-slate-600 cursor-not-allowed'
              }`}
            >
              <Send size={16} />
              Sorgu Başlat
            </button>
        </form>
        <div className="flex-grow backdrop-blur-md bg-black/20 border border-white/10 rounded-xl p-4 flex items-center justify-center">
           <div className="text-center text-slate-500">
             <h3 className="text-lg font-semibold">Sorgu Alanı</h3>
             <p className="text-sm mt-1">Gelecekteki sorgu metinleri burada görüntülenecektir.</p>
           </div>
        </div>
      </div>
  );
};

export default QueryView;
