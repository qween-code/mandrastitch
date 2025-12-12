import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { api } from '../../lib/api';
import { Cattle } from '../../types';
import { 
  Search, Plus, MoreHorizontal, ChevronRight, 
  TrendingUp, TrendingDown, Ban, Activity, Droplet, PawPrint
} from 'lucide-react';

const CattleList = () => {
  const navigate = useNavigate();
  const [allCattle, setAllCattle] = useState<Cattle[]>([]);
  const [filteredCattle, setFilteredCattle] = useState<Cattle[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBreed, setSelectedBreed] = useState('Tüm Irklar');
  const [statusTab, setStatusTab] = useState<'Tümü' | 'Sağımda' | 'Kuruda' | 'Hasta'>('Tümü');

  useEffect(() => {
    const fetchCattle = async () => {
      const { data } = await api.cattle.list();
      if (data) {
        setAllCattle(data);
        setFilteredCattle(data);
      }
      setLoading(false);
    };
    fetchCattle();
  }, []);

  // Filter Logic
  useEffect(() => {
    let result = allCattle;

    // 1. Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c => 
        c.tag_number.toLowerCase().includes(q) || 
        (c.name && c.name.toLowerCase().includes(q))
      );
    }

    // 2. Breed
    if (selectedBreed !== 'Tüm Irklar') {
      result = result.filter(c => c.breed === selectedBreed);
    }

    // 3. Status Tabs
    if (statusTab !== 'Tümü') {
      if (statusTab === 'Sağımda') result = result.filter(c => c.status === 'active');
      if (statusTab === 'Kuruda') result = result.filter(c => c.status === 'dry');
      if (statusTab === 'Hasta') result = result.filter(c => c.status === 'sick');
    }

    setFilteredCattle(result);
  }, [searchQuery, selectedBreed, statusTab, allCattle]);

  const stats = {
    total: allCattle.length,
    milking: allCattle.filter(c => c.status === 'active').length,
    dry: allCattle.filter(c => c.status === 'dry').length,
    sick: allCattle.filter(c => c.status === 'sick').length
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'active':
        return (
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-sm font-bold border border-green-100 dark:border-green-900/30">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Sağımda
          </span>
        );
      case 'dry':
        return (
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 text-sm font-bold border border-gray-200 dark:border-white/10">
            <span className="w-2 h-2 rounded-full bg-gray-400"></span>
            Kuruda
          </span>
        );
      case 'sick':
        return (
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-bold border border-red-100 dark:border-red-900/30">
            <Activity size={14} />
            Hasta (Mastitis)
          </span>
        );
      default:
        return null;
    }
  };

  // Get unique breeds for dropdown
  const uniqueBreeds = ['Tüm Irklar', ...new Set(allCattle.map(c => c.breed))];

  return (
    <div className="flex h-screen w-full bg-bg-light dark:bg-bg-dark">
      <Sidebar />
      <main className="flex-1 lg:ml-72 flex flex-col h-full overflow-y-auto">
        <div className="max-w-[1600px] mx-auto w-full p-6 md:p-8 flex flex-col gap-8">
          
          {/* Header & Stats */}
          <div className="flex flex-col md:flex-row gap-8 justify-between items-start md:items-end">
            <div>
              <div className="flex items-center gap-2 mb-2 text-gray-500 dark:text-gray-400 text-sm">
                <span>Ana Sayfa</span>
                <ChevronRight size={16} />
                <span className="text-gray-900 dark:text-white font-medium">Sığır Listesi</span>
              </div>
              <h1 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white mb-6">Sığır Envanteri</h1>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-[#1e2c16] border border-gray-100 dark:border-white/5 shadow-sm min-w-[180px]">
                  <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <PawPrint size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Toplam Sığır</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-[#1e2c16] border border-gray-100 dark:border-white/5 shadow-sm min-w-[180px]">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-green-700 dark:text-primary">
                    <Droplet size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Sağımda</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.milking}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-[#1e2c16] border border-gray-100 dark:border-white/5 shadow-sm min-w-[180px]">
                  <div className="w-12 h-12 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-600 dark:text-orange-400">
                    <Ban size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Kuruda</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.dry}</p>
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={() => navigate('/cattle/new')}
              className="bg-primary hover:bg-primary-hover text-black font-bold py-3 px-6 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-primary/20 shrink-0 transform active:scale-95"
            >
              <Plus size={20} />
              Yeni Sığır Ekle
            </button>
          </div>

          {/* Filters & Toolbar */}
          <div className="bg-white dark:bg-[#1e2c16] rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-white/5">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              
              {/* Search & Dropdown */}
              <div className="flex flex-1 w-full flex-col sm:flex-row gap-4">
                <div className="relative flex-1 min-w-[280px]">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-[#162210] border-transparent focus:border-primary outline-none focus:ring-0 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 transition-all font-medium" 
                    placeholder="Küpe No ile ara (örn: TR-35...)" 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="relative w-full sm:w-48">
                  <select 
                    className="w-full pl-4 pr-10 py-3 bg-gray-50 dark:bg-[#162210] border-transparent focus:border-primary outline-none focus:ring-0 rounded-xl text-gray-900 dark:text-white appearance-none cursor-pointer font-medium"
                    value={selectedBreed}
                    onChange={(e) => setSelectedBreed(e.target.value)}
                  >
                    {uniqueBreeds.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                  <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none rotate-90" size={16} />
                </div>
              </div>

              {/* Status Tabs */}
              <div className="flex gap-2 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
                {['Tümü', 'Sağımda', 'Kuruda', 'Hasta'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setStatusTab(tab as any)}
                    className={`
                      px-5 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all active:scale-95
                      ${statusTab === tab 
                        ? 'bg-gray-900 text-white dark:bg-white dark:text-black' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-300 dark:hover:bg-white/10'}
                    `}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Cattle List */}
          <div className="flex flex-col gap-4">
            {/* Header Row */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-2 text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
              <div className="col-span-3">Sığır Bilgisi</div>
              <div className="col-span-2">Irk</div>
              <div className="col-span-2">Durum</div>
              <div className="col-span-2">Doğum Tarihi</div>
              <div className="col-span-2">Son Verim (Günlük)</div>
              <div className="col-span-1 text-right">İşlem</div>
            </div>

            {/* List Items */}
            {loading ? (
              <div className="text-center py-20 text-gray-500">Yükleniyor...</div>
            ) : filteredCattle.length === 0 ? (
              <div className="text-center py-20 text-gray-500 bg-white dark:bg-[#1e2c16] rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
                Kayıt bulunamadı.
              </div>
            ) : (
              filteredCattle.map((cow) => (
                <div 
                  key={cow.id}
                  onClick={() => navigate(`/cattle/${cow.id}`)}
                  className="group bg-white dark:bg-[#1e2c16] rounded-2xl p-4 shadow-sm border border-transparent hover:border-primary/30 hover:shadow-md transition-all duration-200 cursor-pointer"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    
                    {/* Info */}
                    <div className="col-span-1 md:col-span-3 flex items-center gap-4">
                      <div 
                        className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-white/5 bg-cover bg-center shrink-0 border border-gray-100 dark:border-white/10" 
                        style={{ backgroundImage: `url(${cow.image_url})` }}
                      ></div>
                      <div>
                        <p className="text-lg font-bold text-gray-900 dark:text-white font-mono tracking-tight">{cow.tag_number}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 md:hidden">{cow.breed} • {cow.name}</p>
                        {cow.name && <p className="hidden md:block text-xs text-gray-400 font-medium mt-0.5">"{cow.name}"</p>}
                      </div>
                    </div>
                    
                    {/* Breed */}
                    <div className="col-span-1 md:col-span-2 hidden md:block">
                      <p className="text-gray-900 dark:text-gray-200 font-medium">{cow.breed}</p>
                    </div>

                    {/* Status */}
                    <div className="col-span-1 md:col-span-2">
                      {getStatusBadge(cow.status)}
                    </div>

                    {/* Date */}
                    <div className="col-span-1 md:col-span-2 text-gray-600 dark:text-gray-300 font-medium">
                      {cow.birth_date} <span className="text-xs text-gray-400 ml-1">({cow.age_string})</span>
                    </div>

                    {/* Yield */}
                    <div className="col-span-1 md:col-span-2">
                      <div className="flex items-center gap-2">
                        {cow.daily_milk_avg && cow.daily_milk_avg > 0 ? (
                          <>
                            <span className="font-bold text-lg text-gray-900 dark:text-white">{cow.daily_milk_avg} Lt</span>
                            {cow.last_milk_change !== undefined && (
                              <span className={`text-xs px-1.5 py-0.5 rounded flex items-center font-bold ${cow.last_milk_change >= 0 ? 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400' : 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400'}`}>
                                {cow.last_milk_change >= 0 ? <TrendingUp size={10} className="mr-0.5"/> : <TrendingDown size={10} className="mr-0.5"/>} 
                                {Math.abs(cow.last_milk_change)}%
                              </span>
                            )}
                          </>
                        ) : (
                          <div className="flex items-center gap-2 text-gray-400">
                            <span className="font-bold text-lg">--</span>
                            <span className="text-xs">Dinlenmede</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action */}
                    <div className="col-span-1 md:col-span-1 flex justify-end">
                      <button className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-white/10 dark:hover:text-white transition-colors">
                        <MoreHorizontal size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-white/10">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              <span className="font-bold text-gray-900 dark:text-white">1</span> - <span className="font-bold text-gray-900 dark:text-white">{filteredCattle.length}</span> / {allCattle.length} sığır gösteriliyor
            </p>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-sm font-medium text-gray-500 bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg hover:bg-gray-50 dark:hover:bg-white/10 disabled:opacity-50">
                Önceki
              </button>
              <button className="px-4 py-2 text-sm font-medium text-black bg-primary rounded-lg hover:bg-opacity-90 transition-colors">
                Sonraki
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default CattleList;