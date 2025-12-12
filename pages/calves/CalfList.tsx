import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { api } from '../../lib/api';
import { Cattle } from '../../types';
import { 
  Search, Plus, MoreHorizontal, Filter, Baby, Droplet, Activity, Calendar, ChevronRight
} from 'lucide-react';

const CalfList = () => {
  const navigate = useNavigate();
  const [allCalves, setAllCalves] = useState<Cattle[]>([]);
  const [filteredCalves, setFilteredCalves] = useState<Cattle[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tüm Durumlar');
  const [genderFilter, setGenderFilter] = useState('Tüm Cinsiyetler');

  useEffect(() => {
    const fetchCalves = async () => {
      const { data } = await api.cattle.list();
      if (data) {
        // Filter only cattle that are calves (status young, sick calves, etc.)
        // Assuming 'young' status is for calves, and we might check age or ID in a real app
        const calfData = data.filter(c => c.status === 'young' || (c.status === 'sick' && c.age_string?.includes('Günlük')));
        setAllCalves(calfData);
        setFilteredCalves(calfData);
      }
      setLoading(false);
    };
    fetchCalves();
  }, []);

  // Filter Logic
  useEffect(() => {
    let result = allCalves;

    if (searchQuery) {
        const q = searchQuery.toLowerCase();
        result = result.filter(c => c.tag_number.toLowerCase().includes(q) || (c.name && c.name.toLowerCase().includes(q)));
    }

    if (statusFilter !== 'Tüm Durumlar') {
        if(statusFilter === 'Sağlıklı') result = result.filter(c => c.status === 'young' && c.group !== 'Yenidoğan');
        if(statusFilter === 'Hasta') result = result.filter(c => c.status === 'sick');
        if(statusFilter === 'Yeni') result = result.filter(c => c.group === 'Yenidoğan');
    }

    if (genderFilter !== 'Tüm Cinsiyetler') {
        if(genderFilter === 'Dişi') result = result.filter(c => c.gender === 'female');
        if(genderFilter === 'Erkek') result = result.filter(c => c.gender === 'male');
    }

    setFilteredCalves(result);

  }, [searchQuery, statusFilter, genderFilter, allCalves]);


  const stats = {
    total: allCalves.length,
    sick: allCalves.filter(c => c.status === 'sick').length,
    newBorn: allCalves.filter(c => c.group === 'Yenidoğan' || c.age_string?.includes('Günlük')).length,
    avgMilk: 5.2 // Mock avg
  };

  const getStatusBadge = (status: string, group?: string) => {
    if (status === 'sick') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-bold border border-red-200 dark:border-red-800/50">
          <Activity size={14} />
          Hasta
        </span>
      );
    }
    if (group === 'Yenidoğan' || status === 'young' && group?.includes('Yenidoğan')) {
       return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs font-bold border border-orange-200 dark:border-orange-800/50">
          <Activity size={14} />
          İzleniyor
        </span>
       );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold border border-green-200 dark:border-green-800/50">
        <span className="w-2 h-2 rounded-full bg-green-500"></span>
        Sağlıklı
      </span>
    );
  };

  return (
    <div className="flex h-screen w-full bg-bg-light dark:bg-bg-dark">
      <Sidebar />
      <main className="flex-1 lg:ml-72 flex flex-col h-full overflow-y-auto">
        <div className="max-w-[1600px] mx-auto w-full p-6 md:p-8 flex flex-col gap-8">
          
          {/* Header & Stats */}
          <div className="flex flex-col md:flex-row gap-8 justify-between items-start md:items-end">
            <div>
              <div className="flex items-center gap-2 mb-2 text-gray-500 dark:text-gray-400 text-sm">
                <span>Yönetim</span>
                <span className="text-gray-300">/</span>
                <span className="text-gray-900 dark:text-white font-bold">Hayvanlar</span>
              </div>
              <h1 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white mb-2">Buzağı Yönetimi</h1>
              <p className="text-gray-500 max-w-2xl">Çiftlikteki tüm buzağıların sağlık, beslenme ve gelişim süreçlerini tek ekrandan takip edin.</p>
            </div>
            
            <button 
                onClick={() => navigate('/cattle/new?status=young')} // Link to CattleForm with query param
                className="bg-primary hover:bg-primary-hover text-black font-bold py-3 px-6 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-primary/20 shrink-0 transform active:scale-95"
            >
              <Plus size={20} />
              Yeni Buzağı Ekle
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex flex-col gap-1 rounded-2xl p-5 bg-white dark:bg-[#1e2c16] border border-transparent dark:border-white/5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded-lg text-blue-600 dark:text-blue-400">
                  <Baby size={24} />
                </div>
                <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold px-2 py-1 rounded-full">+12%</span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mt-3">Toplam Buzağı</p>
              <p className="text-gray-900 dark:text-white text-3xl font-bold">{stats.total}</p>
            </div>

            <div className="flex flex-col gap-1 rounded-2xl p-5 bg-white dark:bg-[#1e2c16] border border-transparent dark:border-white/5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="bg-red-50 dark:bg-red-900/20 p-2 rounded-lg text-red-600 dark:text-red-400">
                  <Activity size={24} />
                </div>
                <span className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-bold px-2 py-1 rounded-full">Kritik</span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mt-3">Hasta / Tedavide</p>
              <p className="text-gray-900 dark:text-white text-3xl font-bold">{stats.sick}</p>
            </div>

            <div className="flex flex-col gap-1 rounded-2xl p-5 bg-white dark:bg-[#1e2c16] border border-transparent dark:border-white/5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="bg-amber-50 dark:bg-amber-900/20 p-2 rounded-lg text-amber-600 dark:text-amber-400">
                  <Droplet size={24} />
                </div>
                <span className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs font-bold px-2 py-1 rounded-full">-0.5%</span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mt-3">Günlük Süt (Ort.)</p>
              <p className="text-gray-900 dark:text-white text-3xl font-bold">{stats.avgMilk} <span className="text-lg text-gray-400 font-normal">Lt</span></p>
            </div>

            <div className="flex flex-col gap-1 rounded-2xl p-5 bg-white dark:bg-[#1e2c16] border border-transparent dark:border-white/5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="bg-purple-50 dark:bg-purple-900/20 p-2 rounded-lg text-purple-600 dark:text-purple-400">
                  <Calendar size={24} />
                </div>
                <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs font-bold px-2 py-1 rounded-full">Yeni</span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mt-3">Bu Hafta Doğan</p>
              <p className="text-gray-900 dark:text-white text-3xl font-bold">{stats.newBorn}</p>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white dark:bg-[#1e2c16] rounded-2xl p-2 shadow-sm border border-gray-100 dark:border-white/5 flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                className="w-full h-12 pl-12 pr-4 bg-gray-50 dark:bg-[#162210] border-none rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary/50 text-sm font-medium" 
                placeholder="Küpe numarası veya isim ile ara..." 
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2 p-1 overflow-x-auto">
              <select 
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="h-10 pl-3 pr-8 bg-gray-50 dark:bg-[#162210] border-none rounded-lg text-gray-900 dark:text-white text-sm font-medium focus:ring-2 focus:ring-primary/50 cursor-pointer"
              >
                <option>Tüm Durumlar</option>
                <option>Sağlıklı</option>
                <option>Hasta</option>
                <option>Yeni</option>
              </select>
              <select 
                value={genderFilter}
                onChange={e => setGenderFilter(e.target.value)}
                className="h-10 pl-3 pr-8 bg-gray-50 dark:bg-[#162210] border-none rounded-lg text-gray-900 dark:text-white text-sm font-medium focus:ring-2 focus:ring-primary/50 cursor-pointer"
              >
                <option>Tüm Cinsiyetler</option>
                <option>Dişi</option>
                <option>Erkek</option>
              </select>
              <button className="h-10 w-10 flex items-center justify-center rounded-lg bg-gray-50 dark:bg-[#162210] text-gray-500 hover:text-primary transition-colors">
                <Calendar size={18} />
              </button>
            </div>
          </div>

          {/* List */}
          <div className="flex flex-col gap-3">
            {/* Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-2 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
              <div className="col-span-3">Buzağı Bilgisi</div>
              <div className="col-span-2">Durum</div>
              <div className="col-span-2">Yaş / Doğum</div>
              <div className="col-span-3">Günlük Süt Tüketimi</div>
              <div className="col-span-1">Konum</div>
              <div className="col-span-1 text-right">İşlemler</div>
            </div>

            {loading ? <div className="text-center py-10">Yükleniyor...</div> : filteredCalves.length === 0 ? <div className="text-center py-10 text-gray-500 bg-white rounded-xl">Kayıt bulunamadı.</div> : filteredCalves.map((calf) => (
              <div 
                key={calf.id} 
                onClick={() => navigate(`/calves/${calf.id}`)}
                className="group relative flex flex-col md:grid md:grid-cols-12 gap-4 items-center bg-white dark:bg-[#1e2c16] p-4 rounded-2xl border border-transparent shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-pointer"
              >
                <div className="col-span-3 w-full flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-200 dark:bg-gray-700 bg-cover bg-center shrink-0 border border-gray-100 dark:border-white/10" style={{backgroundImage: `url(${calf.image_url})`}}></div>
                  <div className="flex flex-col">
                    <span className="text-gray-900 dark:text-white font-bold text-base">{calf.tag_number}</span>
                    <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 text-xs">
                      <span className={`material-symbols-outlined text-[14px] ${calf.gender === 'female' ? 'text-pink-400' : 'text-blue-400'}`}>
                        {calf.gender === 'female' ? 'female' : 'male'}
                      </span>
                      <span>{calf.breed}</span>
                    </div>
                  </div>
                </div>

                <div className="col-span-2 w-full flex md:block">
                  {getStatusBadge(calf.status, calf.group)}
                </div>

                <div className="col-span-2 w-full flex flex-col justify-center">
                  <span className="text-gray-900 dark:text-white font-bold text-sm">{calf.age_string}</span>
                  <span className="text-gray-500 dark:text-gray-400 text-xs">{calf.birth_date}</span>
                </div>

                <div className="col-span-3 w-full flex flex-col gap-1.5 pr-4">
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Hedef: {calf.calf_milk_target}L</span>
                    <span className={`text-sm font-bold ${calf.calf_milk_actual && calf.calf_milk_actual < (calf.calf_milk_target || 0) * 0.8 ? 'text-red-500' : 'text-gray-900 dark:text-white'}`}>{calf.calf_milk_actual}L</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${calf.status === 'sick' ? 'bg-red-500' : (calf.group === 'Yenidoğan' ? 'bg-orange-400' : 'bg-primary')}`}
                      style={{ width: `${Math.min(100, ((calf.calf_milk_actual || 0) / (calf.calf_milk_target || 1)) * 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div className="col-span-1 w-full text-gray-900 dark:text-gray-300 text-sm font-medium">
                  {calf.group}
                </div>

                <div className="col-span-1 w-full flex justify-end">
                  <button className="size-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                    <MoreHorizontal size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-between items-center py-4">
            <span className="text-sm text-gray-500">Toplam {filteredCalves.length} kayıttan 1-{Math.min(4, filteredCalves.length)} arası gösteriliyor</span>
            <div className="flex gap-2">
              <button className="size-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-900 dark:text-white transition-colors disabled:opacity-50">
                <ChevronRight size={16} className="rotate-180" />
              </button>
              <button className="size-10 flex items-center justify-center rounded-lg bg-primary text-black font-bold text-sm shadow-md">1</button>
              <button className="size-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-900 dark:text-white font-medium text-sm transition-colors">2</button>
              <button className="size-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-900 dark:text-white transition-colors">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default CalfList;