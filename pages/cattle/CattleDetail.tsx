import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../../lib/api';
import { Cattle, HealthRecord, MilkRecord } from '../../types';
import { Milk, Baby, Stethoscope, ChevronDown, X, Save, Activity, Syringe, Pill, Calendar } from 'lucide-react';

const CattleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cow, setCow] = useState<Cattle | null>(null);
  
  // Dynamic Data States
  const [milkRecords, setMilkRecords] = useState<MilkRecord[]>([]);
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  const [offspring, setOffspring] = useState<Cattle[]>([]);
  
  const [loading, setLoading] = useState(true);
  
  // Interaction States
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);
  const [showMilkModal, setShowMilkModal] = useState(false);
  const [milkAmount, setMilkAmount] = useState('');
  const [milkLoading, setMilkLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      setLoading(true);
      
      // Fetch Cow Basic Info
      const cowRes = await api.cattle.get(id);
      if (cowRes.data) setCow(cowRes.data);

      // Fetch Related Data in Parallel
      const [milkRes, healthRes, childrenRes] = await Promise.all([
          api.milk.listByCattle(id),
          api.health.listByCattle(id),
          api.cattle.getChildren(id)
      ]);

      if(milkRes.data) setMilkRecords(milkRes.data);
      if(healthRes.data) setHealthRecords(healthRes.data);
      if(childrenRes.data) setOffspring(childrenRes.data);

      setLoading(false);
    };
    fetchData();
  }, [id]);

  const handleDelete = async () => {
    if (confirm('Bu sığırı silmek istediğinize emin misiniz? Bu işlem geri alınamaz.')) {
      if (id) await api.cattle.delete(id);
      navigate('/cattle');
    }
  };

  const handleSaveMilk = async () => {
      if (!milkAmount || !id) return;
      setMilkLoading(true);
      
      const today = new Date().toISOString().split('T')[0];
      
      await api.milk.create({
          cattle_id: id,
          date: today,
          amount: parseFloat(milkAmount)
      });
      
      // Refresh Data
      const [cowRes, milkRes] = await Promise.all([
          api.cattle.get(id),
          api.milk.listByCattle(id)
      ]);
      
      if(cowRes.data) setCow(cowRes.data);
      if(milkRes.data) setMilkRecords(milkRes.data);
      
      setMilkLoading(false);
      setShowMilkModal(false);
      setMilkAmount('');
  };

  if (loading) return <div className="flex h-screen items-center justify-center bg-bg-light text-text-main">Yükleniyor...</div>;
  if (!cow) return <div className="flex h-screen items-center justify-center bg-bg-light text-text-main">Sığır bulunamadı.</div>;

  // Chart Data Preparation
  const recentMilk = milkRecords.slice(-15); // Last 15 records
  const maxMilk = recentMilk.length > 0 ? Math.max(...recentMilk.map(m => m.amount)) : 40;

  return (
    <div className="bg-bg-light text-text-main font-display transition-colors duration-200 min-h-screen flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 bg-white px-6 py-3 shadow-sm">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4 text-text-main cursor-pointer" onClick={() => navigate('/cattle')}>
            <div className="size-8 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">agriculture</span>
            </div>
            <h2 className="text-text-main text-lg font-bold leading-tight tracking-[-0.015em]">Mandra Yönetim</h2>
          </div>
        </div>
        <div className="flex flex-1 justify-end gap-8 items-center">
            <button className="relative text-text-main">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-0 right-0 size-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary/20" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100")' }}></div>
        </div>
      </header>

      {/* Main Content Wrapper */}
      <div className="relative flex w-full flex-col overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <div className="px-4 md:px-10 lg:px-20 xl:px-40 flex flex-1 justify-center py-5">
            <div className="layout-content-container flex flex-col w-full max-w-[1440px] flex-1 gap-6">
              
              {/* Breadcrumbs & Actions */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2 items-center">
                  <a onClick={() => navigate('/dashboard')} className="text-text-muted hover:text-primary text-sm font-medium leading-normal flex items-center gap-1 cursor-pointer">
                    <span className="material-symbols-outlined text-[18px]">home</span> Ana Sayfa
                  </a>
                  <span className="text-text-muted text-sm font-medium leading-normal">/</span>
                  <a onClick={() => navigate('/cattle')} className="text-text-muted hover:text-primary text-sm font-medium leading-normal cursor-pointer">Sürü Yönetimi</a>
                  <span className="text-text-muted text-sm font-medium leading-normal">/</span>
                  <span className="text-text-main text-sm font-bold leading-normal">{cow.tag_number}</span>
                </div>
                <div className="flex gap-3">
                  <button onClick={handleDelete} className="flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-white text-red-600 border border-gray-200 text-sm font-bold shadow-sm hover:bg-red-50 transition-colors">
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                    <span className="hidden sm:inline">Sil</span>
                  </button>
                  <button 
                    onClick={() => navigate(`/cattle/edit/${cow.id}`)}
                    className="flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-white text-text-main border border-gray-200 text-sm font-bold shadow-sm hover:bg-gray-50 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">edit</span>
                    <span className="hidden sm:inline">Düzenle</span>
                  </button>
                  
                  {/* Dropdown Action Button */}
                  <div className="relative">
                    <button 
                        onClick={() => setIsAddMenuOpen(!isAddMenuOpen)}
                        className="flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-primary text-[#131811] text-sm font-bold shadow-md hover:bg-[#4dd610] transition-colors"
                    >
                        <span className="material-symbols-outlined text-[18px]">add</span>
                        <span>Veri Ekle</span>
                        <ChevronDown size={16} />
                    </button>

                    {isAddMenuOpen && (
                        <div className="absolute right-0 top-12 w-56 bg-white rounded-xl shadow-xl border border-gray-100 p-2 z-50 animate-fade-in-up">
                            <button 
                                onClick={() => { setIsAddMenuOpen(false); setShowMilkModal(true); }}
                                className="w-full flex items-center gap-3 px-3 py-3 hover:bg-gray-50 rounded-lg text-left text-sm font-bold text-gray-700 hover:text-primary transition-colors"
                            >
                                <div className="p-1.5 bg-blue-50 rounded-md text-blue-600"><Milk size={18} /></div>
                                Süt Verisi Ekle
                            </button>
                            <button 
                                onClick={() => navigate(`/health/new?cattle_id=${cow.id}`)}
                                className="w-full flex items-center gap-3 px-3 py-3 hover:bg-gray-50 rounded-lg text-left text-sm font-bold text-gray-700 hover:text-primary transition-colors"
                            >
                                <div className="p-1.5 bg-red-50 rounded-md text-red-600"><Stethoscope size={18} /></div>
                                Sağlık Kaydı Ekle
                            </button>
                            <button 
                                onClick={() => navigate(`/cattle/new?status=young&mother_id=${cow.id}`)}
                                className="w-full flex items-center gap-3 px-3 py-3 hover:bg-gray-50 rounded-lg text-left text-sm font-bold text-gray-700 hover:text-primary transition-colors"
                            >
                                <div className="p-1.5 bg-green-50 rounded-md text-green-600"><Baby size={18} /></div>
                                Doğum Ekle (Buzağı)
                            </button>
                        </div>
                    )}
                    {/* Backdrop for dropdown */}
                    {isAddMenuOpen && <div className="fixed inset-0 z-40" onClick={() => setIsAddMenuOpen(false)}></div>}
                  </div>

                </div>
              </div>

              {/* Main Grid Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10">
                
                {/* Left Column: Identity & Bio (3 cols) */}
                <div className="lg:col-span-3 flex flex-col gap-6">
                  {/* Hero Profile Card */}
                  <div className="bg-card-light rounded-xl shadow-sm p-6 flex flex-col gap-5 border border-gray-100">
                    <div className="relative w-full aspect-square rounded-lg overflow-hidden group">
                      <div className="bg-center bg-no-repeat bg-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: `url(${cow.image_url})` }}></div>
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                        <span className={`w-2 h-2 rounded-full ${cow.status === 'active' ? 'bg-primary animate-pulse' : 'bg-gray-400'}`}></span>
                        <span className="text-xs font-bold text-text-main uppercase tracking-wider">
                          {cow.status === 'active' ? 'Laktasyonda' : cow.status === 'dry' ? 'Kuruda' : 'Hasta'}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h1 className="text-3xl font-black text-text-main tracking-tight">{cow.tag_number}</h1>
                      <p className="text-lg font-medium text-text-muted">"{cow.name || 'İsimsiz'}"</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
                      <div>
                        <p className="text-xs text-text-muted uppercase font-bold tracking-wider">Irk</p>
                        <p className="text-text-main font-bold">{cow.breed}</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-muted uppercase font-bold tracking-wider">Yaş</p>
                        <p className="text-text-main font-bold">{cow.age_string || '2 Yıl'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-muted uppercase font-bold tracking-wider">Son Ağırlık</p>
                        <p className="text-text-main font-bold">{cow.weight} kg</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-muted uppercase font-bold tracking-wider">Grup</p>
                        <p className="text-text-main font-bold">{cow.group || '-'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Offspring List */}
                  <div className="bg-card-light rounded-xl shadow-sm p-6 border border-gray-100">
                    <h3 className="text-lg font-bold text-text-main mb-4 flex items-center gap-2">
                      <Baby size={20} className="text-primary" />
                      Yavruları ({offspring.length})
                    </h3>
                    <div className="flex flex-col gap-3">
                      {offspring.length === 0 ? (
                        <p className="text-sm text-gray-400 italic">Henüz kayıtlı yavrusu yok.</p>
                      ) : (
                        offspring.map(calf => (
                          <div key={calf.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => navigate(`/calves/${calf.id}`)}>
                             <div className="w-10 h-10 rounded-full bg-cover bg-center border border-white shadow-sm" style={{backgroundImage: `url(${calf.image_url})`}}></div>
                             <div className="flex flex-col">
                               <span className="text-sm font-bold text-gray-900">{calf.tag_number}</span>
                               <span className="text-xs text-gray-500">{calf.age_string} • {calf.gender === 'female' ? 'Dişi' : 'Erkek'}</span>
                             </div>
                          </div>
                        ))
                      )}
                      
                      <button onClick={() => navigate(`/cattle/new?status=young&mother_id=${cow.id}`)} className="mt-2 text-xs font-bold text-primary hover:text-green-600 flex items-center gap-1">
                        + Doğum Ekle
                      </button>
                    </div>
                  </div>
                </div>

                {/* Middle Column: Productivity & Stats (6 cols) */}
                <div className="lg:col-span-6 flex flex-col gap-6">
                  {/* Milk Yield Chart Section */}
                  <div className="bg-card-light rounded-xl shadow-sm p-6 border border-gray-100 min-h-[350px]">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h3 className="text-lg font-bold text-text-main">Süt Verimi Analizi</h3>
                        <p className="text-sm text-text-muted">Son 15 Sağım Kaydı</p>
                      </div>
                      {cow.last_milk_change !== undefined && (
                        <div className={`flex items-center gap-2 text-sm font-bold px-3 py-1 rounded-full ${cow.last_milk_change >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          <span className="material-symbols-outlined text-sm">{cow.last_milk_change >= 0 ? 'trending_up' : 'trending_down'}</span>
                          {Math.abs(cow.last_milk_change)}% {cow.last_milk_change >= 0 ? 'Artış' : 'Düşüş'}
                        </div>
                      )}
                    </div>
                    
                    {/* DYNAMIC CHART */}
                    <div className="h-64 w-full flex items-end justify-between gap-1 sm:gap-2 px-2 pb-2 border-b border-l border-gray-200 relative mt-8">
                      {/* Empty State */}
                      {recentMilk.length === 0 && (
                          <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-sm italic">
                              Henüz süt verisi girilmemiş.
                          </div>
                      )}

                      {/* Horizontal grid lines */}
                      <div className="absolute w-full top-0 h-[1px] bg-gray-100"></div>
                      <div className="absolute w-full top-1/4 h-[1px] bg-gray-100"></div>
                      <div className="absolute w-full top-2/4 h-[1px] bg-gray-100"></div>
                      <div className="absolute w-full top-3/4 h-[1px] bg-gray-100"></div>
                      
                      {/* Bars */}
                      {recentMilk.map((record, idx) => (
                        <div key={record.id} className={`w-full ${idx === recentMilk.length - 1 ? 'bg-primary shadow-[0_0_15px_rgba(91,236,19,0.5)]' : 'bg-primary/60 hover:bg-primary'} transition-all rounded-t-sm relative group`} style={{ height: `${(record.amount / maxMilk) * 90}%` }}>
                           <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-20 font-bold transition-opacity">
                               {record.amount} Lt<br/><span className="font-normal text-[10px] opacity-70">{new Date(record.date).toLocaleDateString('tr-TR', {day: 'numeric', month: 'short'})}</span>
                           </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-text-muted font-medium">
                      <span>{recentMilk.length > 0 ? new Date(recentMilk[0].date).toLocaleDateString('tr-TR') : '-'}</span>
                      <span>{recentMilk.length > 0 ? new Date(recentMilk[recentMilk.length - 1].date).toLocaleDateString('tr-TR') : '-'}</span>
                    </div>
                  </div>

                  {/* Detailed Stats Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Stat Item */}
                    <div className="bg-card-light rounded-xl p-5 border border-gray-100 flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-blue-100 rounded-md text-blue-600">
                          <span className="material-symbols-outlined text-[20px]">water_drop</span>
                        </div>
                        <p className="text-text-muted text-sm font-medium">Günlük Ortalama</p>
                      </div>
                      <p className="text-text-main text-2xl font-bold tracking-tight">{cow.daily_milk_avg || 0} Lt</p>
                      <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                        <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                    </div>
                    {/* Stat Item */}
                    <div className="bg-card-light rounded-xl p-5 border border-gray-100 flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-yellow-100 rounded-md text-yellow-600">
                          <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                        </div>
                        <p className="text-text-muted text-sm font-medium">Laktasyon Günü</p>
                      </div>
                      <p className="text-text-main text-2xl font-bold tracking-tight">{cow.lactation_day || '-'} Gün</p>
                      <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                        <div className="bg-yellow-500 h-1.5 rounded-full" style={{ width: '45%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Health & History (3 cols) */}
                <div className="lg:col-span-3 flex flex-col gap-6">
                  {/* Health Widget */}
                  <div className="bg-card-light rounded-xl shadow-sm p-6 border border-gray-100 flex flex-col items-center text-center">
                    <h3 className="text-lg font-bold text-text-main w-full text-left mb-4">Sağlık Durumu</h3>
                    <div className="relative size-40 flex items-center justify-center mb-4">
                      <svg className="size-full -rotate-90" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                        <path className="text-gray-200" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3"></path>
                        <path className="text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray={`${cow.health_score || 95}, 100`} strokeLinecap="round" strokeWidth="3"></path>
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-3xl font-black text-text-main">{cow.health_score || 95}</span>
                        <span className="text-xs font-bold text-text-muted uppercase">Puan</span>
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Health History List */}
                  <div className="bg-card-light rounded-xl shadow-sm p-6 border border-gray-100 flex-1 overflow-hidden flex flex-col">
                    <h3 className="text-lg font-bold text-text-main mb-4 flex items-center justify-between">
                       <span>Son İşlemler</span>
                       <button onClick={() => navigate(`/health/new?cattle_id=${cow.id}`)} className="text-primary hover:text-green-600"><PlusCircleIcon size={20} /></button>
                    </h3>
                    
                    <div className="flex flex-col gap-4 overflow-y-auto pr-2 max-h-[300px]">
                      {healthRecords.length === 0 ? (
                        <p className="text-sm text-gray-400 italic">Kayıt bulunamadı.</p>
                      ) : (
                        healthRecords.slice().reverse().map(record => (
                            <div key={record.id} className="relative pl-4 border-l-2 border-gray-200">
                                <div className={`absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full ${record.type === 'treatment' ? 'bg-red-500' : record.type === 'vaccine' ? 'bg-green-500' : 'bg-blue-500'}`}></div>
                                <div className="flex flex-col gap-1">
                                    <div className="flex justify-between items-start">
                                        <span className="text-xs font-bold text-gray-500">{new Date(record.date).toLocaleDateString('tr-TR')}</span>
                                        {record.status === 'active' && <span className="text-[10px] bg-red-100 text-red-600 px-1 rounded font-bold">Aktif</span>}
                                    </div>
                                    <p className="text-sm font-bold text-gray-900">{record.title}</p>
                                    <p className="text-xs text-gray-500 line-clamp-1">{record.detail}</p>
                                </div>
                            </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Milk Data Modal */}
      {showMilkModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in-up">
            <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Günlük Süt Girişi</h3>
                    <button onClick={() => setShowMilkModal(false)} className="text-gray-400 hover:text-gray-900">
                        <X size={24} />
                    </button>
                </div>
                
                <div className="flex flex-col gap-4 mb-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-gray-700">Tarih</label>
                        <input type="date" disabled value={new Date().toISOString().split('T')[0]} className="w-full p-3 bg-gray-50 rounded-xl text-gray-500 font-medium" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-gray-700">Miktar (Litre)</label>
                        <input 
                            type="number" 
                            placeholder="0.00" 
                            value={milkAmount}
                            onChange={e => setMilkAmount(e.target.value)}
                            className="w-full p-4 bg-white border border-gray-200 rounded-xl text-2xl font-bold text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary outline-none" 
                            autoFocus
                        />
                    </div>
                </div>

                <button 
                    onClick={handleSaveMilk} 
                    disabled={milkLoading}
                    className="w-full py-3 bg-primary hover:bg-primary-hover text-black font-bold rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-70"
                >
                    {milkLoading ? 'Kaydediliyor...' : 'Kaydet'} <Save size={20} />
                </button>
            </div>
        </div>
      )}

    </div>
  );
};

// Helper Icon
function PlusCircleIcon({size}: {size: number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>;
}

export default CattleDetail;