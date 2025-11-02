import React, { useState, useCallback } from 'react';
import { Query, QueryOptions } from './types';
import QueryView from './components/QueryView';
import ResultView from './components/ResultView';
import EntitySidebar from './components/EntitySidebar';
import { Database, FileCode, Plus, X } from 'lucide-react';

const App: React.FC = () => {
  const [queries, setQueries] = useState<Query[]>([]);
  const [activeQueryId, setActiveQueryId] = useState<string>('new-query');
  const [selectedEntities, setSelectedEntities] = useState<string[]>(['Entity 1']);

  const handleEntityToggle = useCallback((entity: string) => {
    setSelectedEntities(prev =>
      prev.includes(entity)
        ? prev.filter(e => e !== entity)
        : [...prev, entity]
    );
  }, []);

  const handleStartQuery = useCallback((options: QueryOptions) => {
    const newQuery: Query = {
      id: `query-${Date.now()}`,
      options,
      result: null,
      isLoading: true,
    };

    setQueries(prev => [...prev, newQuery]);
    setActiveQueryId(newQuery.id);

    setTimeout(() => {
      const resultData = [
        { id: Math.floor(Math.random() * 100), name: "Dynamic Project", status: "In Progress", progress: Math.floor(Math.random() * 100) },
        { id: Math.floor(Math.random() * 100), name: "Data Stream Analysis", status: "Completed", progress: 100 },
      ];
      const resultText = `Query for ${options.entities.join(', ')} successful.\n\n${JSON.stringify(resultData, null, 2)}`;
      
      setQueries(prev => prev.map(q => q.id === newQuery.id ? { ...q, result: resultText, isLoading: false } : q));
    }, 1500);
  }, []);
  
  const handleCloseQuery = (e: React.MouseEvent, queryId: string) => {
    e.stopPropagation();
    setQueries(prev => prev.filter(q => q.id !== queryId));
    if (activeQueryId === queryId) {
      setActiveQueryId('new-query');
    }
  };

  const activeQuery = queries.find(q => q.id === activeQueryId);

  const renderContent = () => {
    if (activeQueryId === 'new-query' || !activeQuery) {
      return <QueryView onStartQuery={handleStartQuery} selectedEntities={selectedEntities} />;
    }
    return <ResultView isLoading={activeQuery.isLoading} result={activeQuery.result} queryOptions={activeQuery.options} />;
  };

  const TabButton: React.FC<{text: string, icon?: React.ElementType, onClick: () => void, active?: boolean, children?: React.ReactNode}> = ({ text, icon: Icon, onClick, active, children }) => (
    <button
      onClick={onClick}
      className={`relative flex items-center gap-2 pl-3 pr-4 py-2 text-sm font-semibold transition-all duration-300 rounded-t-lg border-b-2 group ${
        active
          ? 'bg-white/10 text-white border-blue-500'
          : 'text-slate-400 border-transparent hover:bg-white/5 hover:text-slate-200'
      }`}
    >
      {Icon && <Icon size={14} className={active ? 'text-blue-400' : 'text-slate-500'} />}
      <span className="truncate max-w-[150px]">{text}</span>
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-cover bg-center flex flex-col font-sans p-4 lg:p-6">
      <div className="w-full max-w-screen-xl mx-auto backdrop-blur-2xl bg-black/20 border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden h-[95vh]">
        <header className="flex items-end px-3 pt-2 border-b border-white/10 shrink-0">
            <TabButton text="Yeni Sorgu" icon={Plus} onClick={() => setActiveQueryId('new-query')} active={activeQueryId === 'new-query'} />
            <div className="w-px h-6 bg-white/10 self-center mx-1"></div>
            {queries.map((query, index) => (
               <TabButton 
                 key={query.id} 
                 text={`Sonuç ${index + 1}: ${query.options.entities[0]}`}
                 icon={Database}
                 onClick={() => setActiveQueryId(query.id)} 
                 active={activeQueryId === query.id}
               >
                 <span onClick={(e) => handleCloseQuery(e, query.id)} className="absolute top-1.5 right-1.5 p-0.5 rounded-full text-slate-500 group-hover:bg-white/20 group-hover:text-white transition-colors">
                    <X size={12} />
                 </span>
               </TabButton>
            ))}
        </header>

        <main className="flex-grow flex flex-col md:flex-row p-4 gap-4 overflow-y-auto">
          <div className="w-full md:w-1/4 lg:w-1/5 shrink-0">
            <EntitySidebar 
              selectedEntities={selectedEntities}
              onEntityToggle={handleEntityToggle}
            />
          </div>
          <div className="w-full md:w-3/4 lg:w-4/5 flex">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
