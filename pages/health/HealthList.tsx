import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { api } from '../../lib/api';
import { HealthRecord, InventoryItem } from '../../types';
import { 
  ChevronRight, PlusCircle, TrendingUp, Filter, Calendar, 
  Search, ChevronLeft, MoreVertical, AlertTriangle, CheckCircle, Activity,
  Syringe, Stethoscope, Pill
} from 'lucide-react';

const HealthList = () => {
  const navigate = useNavigate();
  const [allRecords, setAllRecords] = useState<HealthRecord[]>([]);
  const [filteredRecords, setFilteredRecords] = useState<HealthRecord[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('Tüm Olaylar');

  useEffect(() => {
    const fetchData = async () => {
      const recordsData = await api.health.list();
      const inventoryData = await api.health.inventory();
      
      if (recordsData.data) {
          setAllRecords(recordsData.data);
          setFilteredRecords(recordsData.data);
      }
      if (inventoryData.data) setInventory(inventoryData.data);
      setLoading(false);
    };
    fetchData();
  }, []);

  // Filter Logic
  useEffect(() => {
    let result = allRecords;

    if(search) {
        const q = search.toLowerCase();
        result = result.filter(r => 
            r.cattle_tag.toLowerCase().includes(q) || 
            (r.cattle_name && r.cattle_name.toLowerCase().includes(q)) || 
            r.title.toLowerCase().includes(q)
        );
    }

    if(typeFilter !== 'Tüm Olaylar') {
        if(typeFilter === 'Aşılar') result = result.filter(r => r.type === 'vaccine');
        if(typeFilter === 'Tedaviler') result = result.filter(r => r.type === 'treatment');
        if(typeFilter === 'Kontroller') result = result.filter(r => r.type === 'checkup');
    }

    setFilteredRecords(result);

  }, [search, typeFilter, allRecords]);


  const getRecordTypeIcon = (type: string) => {
    switch(type) {
      case 'treatment': return <Pill size={16} />;
      case 'vaccine': return <Syringe size={16} />;
      case 'checkup': return <Stethoscope size={16} />;
      default: return <Activity size={16} />;
    }
  };

  const getRecordTypeStyle = (type: string) => {
    switch(type) {
      case 'treatment': return "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800/30";
      case 'vaccine': return "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800/30";
      case 'checkup': return "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800/30";
      default: return "bg-gray-50 text-gray-700";
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'active': return <span className="rounded bg-red-50 dark:bg-red-900/40 px-2 py-1 text-xs font-bold text-red-600 dark:text-red-300">Aktif</span>;
      case 'completed': return <span className="rounded bg-gray-100 dark:bg-gray-800 px-2 py-1 text-xs font-bold text-gray-600 dark:text-gray-400">Tamamlandı</span>;
      case 'planned': return <span className="rounded bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 text-xs font-bold text-yellow-600 dark:text-yellow-400">Planlandı</span>;
      default: return null;
    }
  };

  return (
    <div className="flex h-screen w-full bg-bg-light dark:bg-bg-dark">
      <Sidebar />
      <main className="flex-1 lg:ml-72 flex flex-col h-full overflow-y-auto">
        <div className="max-w-[1600px] mx-auto w-full p-6 md:p-8 flex flex-col gap-8">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="hover:underline cursor-pointer" onClick={() => navigate('/dashboard')}>Ana Sayfa</span>
            <ChevronRight size={14} />
            <span className="hover:underline cursor-pointer" onClick={() => navigate('/cattle')}>Hayvanlar</span>
            <ChevronRight size={14} />
            <span className="font-bold text-gray-900 dark:text-white">Sağlık Yönetimi</span>
          </div>

          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-2">Sağlık Kayıtları Yönetimi</h1>
              <p className="text-gray-500 max-w-2xl">Tüm sığır ve buzağıların sağlık durumlarını, tedavilerini, aşı takvimini ve veteriner ziyaretlerini merkezi olarak yönetin.</p>
            </div>
            <button 
                onClick={() => navigate('/health/new')} // Linked to new Form
                className="flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-black shadow-md shadow-primary/20 hover:bg-primary-hover transition-transform active:scale-95"
            >
              <PlusCircle size={20} />
              <span>Yeni Kayıt Ekle</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-2 rounded-xl bg-white dark:bg-[#1e2c16] p-5 shadow-sm border border-gray-100 dark:border-white/5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Aktif Tedaviler</p>
                <Activity size={20} className="text-gray-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{allRecords.filter(r => r.status === 'active' && r.type === 'treatment').length}</p>
                <span className="flex items-center text-xs font-bold text-red-600 bg-red-100 dark:bg-red-900/30 px-1.5 py-0.5 rounded">
                  <TrendingUp size={12} className="mr-0.5" /> +2
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-xl bg-white dark:bg-[#1e2c16] p-5 shadow-sm border border-gray-100 dark:border-white/5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Yaklaşan Aşılar</p>
                <Syringe size={20} className="text-gray-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-gray-900 dark:text-white">12</p>
                <span className="flex items-center text-xs font-bold text-gray-500 bg-gray-100 dark:bg-white/10 px-1.5 py-0.5 rounded">Bu Hafta</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-xl bg-white dark:bg-[#1e2c16] p-5 shadow-sm border border-gray-100 dark:border-white/5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Aylık Vet Ziyareti</p>
                <Stethoscope size={20} className="text-gray-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-gray-900 dark:text-white">3</p>
                <span className="flex items-center text-xs font-bold text-green-600 bg-green-100 dark:bg-green-900/30 px-1.5 py-0.5 rounded">
                  <TrendingUp size={12} className="mr-0.5" /> +1
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-xl bg-white dark:bg-[#1e2c16] p-5 shadow-sm border border-gray-100 dark:border-white/5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Sağlık Skoru</p>
                <Activity size={20} className="text-gray-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-gray-900 dark:text-white">%94</p>
                <span className="flex items-center text-xs font-bold text-green-600 bg-green-100 dark:bg-green-900/30 px-1.5 py-0.5 rounded">Mükemmel</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            
            {/* Left Column: List (75%) */}
            <div className="lg:col-span-3 flex flex-col gap-4">
              
              {/* Filter Bar */}
              <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white dark:bg-[#1e2c16] p-3 shadow-sm border border-gray-100 dark:border-white/5">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    className="block w-full rounded-lg border-0 bg-gray-50 dark:bg-bg-dark py-2.5 pl-10 pr-3 text-sm placeholder:text-gray-500 focus:ring-2 focus:ring-primary dark:text-white" 
                    placeholder="Küpe No, İsim veya Hastalık ile ara..." 
                    type="text"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                  <button className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1e2c16] px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800">
                    <Filter size={18} /> Filtrele
                  </button>
                  <button className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1e2c16] px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800">
                    <Calendar size={18} /> Tarih
                  </button>
                  <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 mx-1"></div>
                  <select 
                    value={typeFilter}
                    onChange={e => setTypeFilter(e.target.value)}
                    className="rounded-lg border-0 bg-gray-50 dark:bg-bg-dark py-2.5 pl-3 pr-8 text-sm font-medium text-gray-700 dark:text-white focus:ring-2 focus:ring-primary cursor-pointer"
                  >
                    <option>Tüm Olaylar</option>
                    <option>Aşılar</option>
                    <option>Tedaviler</option>
                    <option>Kontroller</option>
                  </select>
                </div>
              </div>

              {/* Data Table */}
              <div className="flex flex-col rounded-xl bg-white dark:bg-[#1e2c16] shadow-sm border border-gray-100 dark:border-white/5 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-gray-900 dark:text-white">
                    <thead className="bg-gray-50 dark:bg-black/20 text-xs uppercase text-gray-500 font-bold">
                      <tr>
                        <th className="px-6 py-4">Tarih</th>
                        <th className="px-6 py-4">Hayvan</th>
                        <th className="px-6 py-4">Olay Tipi</th>
                        <th className="px-6 py-4">Tanı / Detay</th>
                        <th className="px-6 py-4">Durum</th>
                        <th className="px-6 py-4">Uygulayan</th>
                        <th className="px-6 py-4 text-right">İşlem</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {loading ? (
                        <tr><td colSpan={7} className="text-center py-10">Yükleniyor...</td></tr>
                      ) : filteredRecords.length === 0 ? (
                        <tr><td colSpan={7} className="text-center py-10 text-gray-400">Kayıt bulunamadı.</td></tr>
                      ) : (
                        filteredRecords.map((record) => (
                        <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group cursor-pointer" onClick={() => navigate(`/cattle/${record.cattle_id}`)}>
                          <td className="whitespace-nowrap px-6 py-4 font-medium">{record.date}</td>
                          <td className="whitespace-nowrap px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="h-8 w-8 rounded bg-gray-100 dark:bg-gray-700 flex items-center justify-center font-bold text-xs text-gray-500">TR</div>
                              <div className="flex flex-col">
                                <span className="font-bold text-gray-900 dark:text-white">{record.cattle_name || '-'}</span>
                                <span className="text-xs text-gray-500">{record.cattle_tag}</span>
                              </div>
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-6 py-4">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${getRecordTypeStyle(record.type)}`}>
                              {getRecordTypeIcon(record.type)}
                              {record.type === 'treatment' ? 'Tedavi' : record.type === 'vaccine' ? 'Aşı' : 'Kontrol'}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-6 py-4">
                            <div className="flex flex-col">
                              <span className="font-medium text-gray-900 dark:text-white">{record.title}</span>
                              <span className="text-xs text-gray-500">{record.detail}</span>
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-6 py-4">
                            {getStatusBadge(record.status)}
                          </td>
                          <td className="whitespace-nowrap px-6 py-4 text-gray-500">{record.performer}</td>
                          <td className="whitespace-nowrap px-6 py-4 text-right">
                            <button className="text-gray-400 hover:text-primary transition-colors">
                              <MoreVertical size={20} />
                            </button>
                          </td>
                        </tr>
                      )))}
                    </tbody>
                  </table>
                </div>
                
                {/* Pagination */}
                <div className="flex items-center justify-between border-t border-gray-100 dark:border-white/5 px-6 py-4">
                  <span className="text-sm text-gray-500">Toplam {filteredRecords.length} kayıt gösteriliyor</span>
                  <div className="flex items-center gap-2">
                    <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1e2c16] text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800">
                      <ChevronLeft size={20} />
                    </button>
                    <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-black font-bold">1</button>
                    <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1e2c16] text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
                    <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1e2c16] text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800">
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Sidebar (25%) */}
            <div className="lg:col-span-1 flex flex-col gap-6">
              
              {/* Inventory Widget */}
              <div className="flex flex-col rounded-xl bg-white dark:bg-[#1e2c16] p-5 shadow-sm border border-gray-100 dark:border-white/5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">İlaç Stok Durumu</h3>
                  <button className="text-sm font-medium text-primary hover:text-green-600">Yönet</button>
                </div>
                <div className="flex flex-col gap-5">
                  {inventory.map(item => (
                    <div key={item.id} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-gray-900 dark:text-gray-100">{item.name}</span>
                        <span className={`font-bold text-xs ${item.status === 'critical' ? 'text-red-600' : item.status === 'medium' ? 'text-yellow-600' : 'text-gray-500'}`}>
                          {item.status === 'critical' ? 'Kritik' : item.status === 'medium' ? 'Orta' : 'İyi'} (%{item.stock_level})
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${item.status === 'critical' ? 'bg-red-500' : item.status === 'medium' ? 'bg-yellow-500' : 'bg-primary'}`}
                          style={{ width: `${item.stock_level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-5 flex w-full items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-black/20 py-2 text-sm font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  + Stok Girişi Yap
                </button>
              </div>

              {/* Alert Widget */}
              <div className="flex flex-col rounded-xl bg-[#23331b] p-5 shadow-sm text-white relative overflow-hidden group">
                <div className="absolute inset-0 z-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1596733430284-f7437764b1a9?q=80&w=600")' }}></div>
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-primary">
                      <AlertTriangle size={20} fill="currentColor" />
                      <span className="text-xs font-bold uppercase tracking-wider">Hatırlatma</span>
                    </div>
                    <h3 className="text-lg font-bold leading-tight mb-2">Yarın Veteriner Kontrolü</h3>
                    <p className="text-sm text-gray-300 mb-4">Dr. Ali Yılmaz yarın sabah 09:00'da aylık rutin kontrol için çiftlikte olacak.</p>
                  </div>
                  <button className="w-full rounded-lg bg-primary py-2 text-sm font-bold text-black hover:bg-primary-hover transition-colors">
                    Listeyi Hazırla
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default HealthList;