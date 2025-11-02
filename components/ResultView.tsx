import React from 'react';
import { QueryOptions } from '../types';
import { HardDriveDownload, Info, ServerCrash } from 'lucide-react';

interface ResultViewProps {
  isLoading: boolean;
  result: string | null;
  queryOptions: QueryOptions | null;
}

const LoadingState: React.FC = () => (
  <div className="flex flex-col items-center justify-center text-center p-8 w-full">
    <div className="relative flex items-center justify-center mb-4">
      <div className="w-16 h-16 border-4 border-blue-500/20 rounded-full"></div>
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin absolute"></div>
       <HardDriveDownload size={32} className="text-blue-400 absolute" />
    </div>
    <h3 className="text-xl font-semibold text-slate-200">Sorgu Çalıştırılıyor...</h3>
    <p className="text-slate-400 mt-2">Verileriniz getiriliyor, lütfen bekleyin.</p>
  </div>
);

const EmptyState: React.FC = () => (
  <div className="flex flex-col items-center justify-center text-center p-8 w-full">
     <ServerCrash size={48} className="text-slate-500 mb-4" />
    <h3 className="text-xl font-semibold text-slate-300">Henüz Bir Sonuç Yok</h3>
    <p className="text-slate-400 mt-2">'Sorgu' sekmesine giderek yeni bir sorgu başlatabilirsiniz.</p>
  </div>
);

const ResultDisplay: React.FC<{ result: string; queryOptions: QueryOptions }> = ({ result, queryOptions }) => (
  <div className="space-y-4 p-1 w-full overflow-y-auto h-full">
    <div className="p-4 rounded-xl backdrop-blur-md bg-black/20 border border-white/10">
        <h2 className="text-lg font-semibold text-blue-400 mb-3 flex items-center gap-2">
            <Info size={20} />
            Sorgu Parametreleri
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                <h4 className="font-semibold text-slate-400 text-xs">Entity'ler</h4>
                <p className="text-slate-200 mt-1">{queryOptions.entities.join(', ')}</p>
            </div>
            <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                <h4 className="font-semibold text-slate-400 text-xs">Sorgu Modu</h4>
                <p className="text-slate-200 mt-1">{queryOptions.mode}</p>
            </div>
            <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                <h4 className="font-semibold text-slate-400 text-xs">Sorgu Türü</h4>
                <p className="text-slate-200 mt-1">{queryOptions.type}</p>
            </div>
        </div>
    </div>
    <div className="p-4 rounded-xl backdrop-blur-md bg-black/20 border border-white/10">
      <h2 className="text-lg font-semibold text-blue-400 mb-3">
        Sorgu Sonucu
      </h2>
      <pre className="bg-black/30 p-4 rounded-lg text-slate-300 text-sm whitespace-pre-wrap font-mono overflow-x-auto border border-white/10">
        <code>{result}</code>
      </pre>
    </div>
  </div>
);

const ResultView: React.FC<ResultViewProps> = ({ isLoading, result, queryOptions }) => {
  const renderContent = () => {
    if (isLoading) {
      return <LoadingState />;
    }
    if (!result || !queryOptions) {
      return <EmptyState />;
    }
    return <ResultDisplay result={result} queryOptions={queryOptions} />;
  };

  return (
    <div className="w-full h-full backdrop-blur-md bg-black/10 border border-white/10 rounded-xl flex items-center justify-center">
      {renderContent()}
    </div>
  );
};

export default ResultView;
