import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { api } from '../../lib/api';
import { Cattle } from '../../types';
import { 
  ArrowLeft, Edit2, Printer, Plus, AlertTriangle, Check, Info, 
  Scale, Syringe, Milk, ChevronDown, Trash2
} from 'lucide-react';

const CalfDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [calf, setCalf] = useState<Cattle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCalf = async () => {
      if (!id) return;
      const { data } = await api.cattle.get(id);
      if (data) setCalf(data);
      setLoading(false);
    };
    fetchCalf();
  }, [id]);

  const handleDelete = async () => {
    if (confirm('Bu buzağı kaydını silmek istediğinize emin misiniz?')) {
        if(id) await api.cattle.delete(id);
        navigate('/calves');
    }
  };

  if (loading) return <div className="flex h-screen items-center justify-center bg-bg-light text-gray-900">Yükleniyor...</div>;
  if (!calf) return <div className="flex h-screen items-center justify-center bg-bg-light text-gray-900">Buzağı bulunamadı.</div>;

  return (
    <div className="flex h-screen w-full bg-bg-light">
      <Sidebar />
      <main className="flex-1 lg:ml-72 flex flex-col h-full overflow-y-auto">
        <div className="max-w-[1440px] mx-auto p-4 md:p-8 lg:p-12 pb-24 w-full">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 mb-6 text-sm">
            <span className="text-gray-500 hover:text-primary cursor-pointer" onClick={() => navigate('/calves')}>Ana Sayfa</span>
            <span className="text-gray-400">/</span>
            <span className="text-gray-500 hover:text-primary cursor-pointer" onClick={() => navigate('/calves')}>Sürü Yönetimi</span>
            <span className="text-gray-400">/</span>
            <span className="font-bold text-gray-900 text-primary">Buzağı #{calf.tag_number.split('-')[2] || calf.tag_number}</span>
          </div>

          <div className="grid grid-cols-12 gap-6 lg:gap-8">
            
            {/* LEFT COLUMN: Identity Card */}
            <div className="col-span-12 lg:col-span-4 xl:col-span-3">
              <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24 border border-gray-100">
                {/* Profile Header */}
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="relative mb-4">
                    <div className="w-32 h-32 rounded-full bg-cover bg-center border-4 border-white shadow-md" style={{backgroundImage: `url(${calf.image_url})`}}></div>
                    <div className="absolute bottom-1 right-1 bg-primary text-black rounded-full p-1.5 border-2 border-white" title="Sağlık Durumu: İyi">
                      <Check size={14} strokeWidth={4} />
                    </div>
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-1">Buzağı #{calf.tag_number.split('-')[2] || calf.tag_number}</h1>
                  <p className="text-gray-500 text-sm font-medium mb-3">{calf.breed} • {calf.gender === 'female' ? 'Dişi' : 'Erkek'}</p>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-primary/20 text-gray-900 border border-primary/30">
                    {calf.status === 'sick' ? 'Karantinada' : 'Sütten Kesilme Dönemi'}
                  </span>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-col gap-3 mb-8 w-full">
                  <button onClick={() => navigate(`/cattle/edit/${calf.id}`)} className="flex items-center justify-center gap-2 w-full h-11 bg-primary hover:bg-primary-hover text-black text-sm font-bold rounded-lg transition-colors shadow-sm shadow-primary/30">
                    <Edit2 size={18} />
                    Profili Düzenle
                  </button>
                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 h-10 bg-gray-100 hover:bg-gray-200 text-gray-900 text-sm font-semibold rounded-lg transition-colors">
                      <Scale size={16} /> Kilo
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 h-10 bg-gray-100 hover:bg-gray-200 text-gray-900 text-sm font-semibold rounded-lg transition-colors">
                      <Syringe size={16} /> Aşı
                    </button>
                  </div>
                  <button onClick={handleDelete} className="flex items-center justify-center gap-2 w-full h-10 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-bold rounded-lg transition-colors border border-red-100">
                    <Trash2 size={16} />
                    Kaydı Sil
                  </button>
                </div>

                {/* Detailed Info Grid */}
                <div className="border-t border-gray-100 pt-6 flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Doğum Tarihi</span>
                    <span className="text-sm font-semibold text-gray-900 tabular-nums">{calf.birth_date}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Mevcut Yaş</span>
                    <span className="text-sm font-semibold text-gray-900">{calf.age_string}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Son Tartım</span>
                    <span className="text-sm font-semibold text-gray-900 tabular-nums">{calf.weight} kg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Anne No</span>
                    <span className="text-sm font-semibold text-primary underline cursor-pointer hover:text-primary/80">TR-35-102</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Baba No</span>
                    <span className="text-sm font-semibold text-primary underline cursor-pointer hover:text-primary/80">TR-35-099</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Timeline & Data Canvas */}
            <div className="col-span-12 lg:col-span-8 xl:col-span-9 flex flex-col gap-6">
              
              {/* Alert Section */}
              <div className="bg-orange-50 border-l-4 border-orange-400 rounded-lg p-4 flex items-start gap-3 shadow-sm">
                <AlertTriangle className="text-orange-500 mt-0.5" size={20} />
                <div>
                  <h4 className="text-sm font-bold text-orange-800">Yaklaşan Aşı Takvimi</h4>
                  <p className="text-sm text-orange-700 mt-1">
                    Buzağı #{calf.tag_number.split('-')[2]} için <strong>Şap Aşısı (Doz 2)</strong> tarihi yaklaşıyor (3 Gün kaldı).
                  </p>
                </div>
                <button className="ml-auto text-sm font-bold text-orange-600 hover:text-orange-800 underline">Takvimi Gör</button>
              </div>

              {/* Metrics & Charts Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Growth Chart */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-bold text-gray-900">Büyüme Grafiği</h3>
                      <p className="text-xs text-gray-500">Ağırlık vs. Irk Standardı</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="flex items-center gap-1 text-xs text-gray-500"><span className="w-2 h-2 rounded-full bg-primary"></span> Buzağı</span>
                      <span className="flex items-center gap-1 text-xs text-gray-500"><span className="w-2 h-2 rounded-full bg-gray-300"></span> Standart</span>
                    </div>
                  </div>
                  {/* CSS-only Chart Placeholder */}
                  <div className="h-48 flex items-end justify-between gap-2 pt-4 relative">
                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                      {[1,2,3,4].map(i => <div key={i} className="w-full h-px bg-gray-100"></div>)}
                    </div>
                    {/* Bars simulating growth */}
                    {[42, 65, 88, 105, 125].map((val, idx) => (
                      <div key={idx} className="w-1/6 bg-primary/20 rounded-t-sm relative group h-full flex items-end">
                         <div className="w-full bg-primary rounded-t-sm" style={{height: `${val/1.5}%`}}></div>
                         <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition">{val}kg</div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-2 px-1">
                    <span>1. Ay</span><span>2. Ay</span><span>3. Ay</span><span>4. Ay</span><span>Bugün</span>
                  </div>
                </div>

                {/* Consumption Metrics */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-gray-900">Günlük Tüketim</h3>
                    <button className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded hover:bg-primary/20 transition">Detay</button>
                  </div>
                  <div className="flex flex-col gap-6">
                    {/* Milk */}
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-gray-500">Süt / Mama</span>
                        <span className="text-sm font-bold text-gray-900">{calf.calf_milk_actual} Litre</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-3">
                        <div className="bg-blue-400 h-3 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                      <div className="flex justify-between mt-1 text-xs text-gray-500">
                        <span>Hedef: {calf.calf_milk_target}L</span>
                        <span className="text-blue-500 font-medium">%75</span>
                      </div>
                    </div>
                    {/* Feed */}
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-gray-500">Başlangıç Yemi</span>
                        <span className="text-sm font-bold text-gray-900">850 gr</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-3">
                        <div className="bg-primary h-3 rounded-full" style={{ width: '45%' }}></div>
                      </div>
                      <div className="flex justify-between mt-1 text-xs text-gray-500">
                        <span>Hedef: 2kg</span>
                        <span className="text-primary font-medium">%45 (Geçiş Dönemi)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Timeline Section */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
                  <h3 className="font-bold text-lg text-gray-900">Geçmiş Hareketler</h3>
                  <div className="flex bg-gray-100 p-1 rounded-lg self-start">
                    <button className="px-4 py-1.5 rounded-md bg-white shadow-sm text-xs font-bold text-gray-900 transition-all">Tümü</button>
                    <button className="px-4 py-1.5 rounded-md text-xs font-semibold text-gray-500 hover:text-gray-900 transition-all">Sağlık</button>
                    <button className="px-4 py-1.5 rounded-md text-xs font-semibold text-gray-500 hover:text-gray-900 transition-all">Beslenme</button>
                    <button className="px-4 py-1.5 rounded-md text-xs font-semibold text-gray-500 hover:text-gray-900 transition-all">Gelişim</button>
                  </div>
                </div>
                
                <div className="relative pl-4 sm:pl-6 border-l-2 border-dashed border-gray-200 space-y-8">
                  {/* Timeline Item 1 */}
                  <div className="relative">
                    <div className="absolute -left-[33px] sm:-left-[41px] bg-primary rounded-full p-1.5 border-4 border-white shadow-sm">
                      <Milk size={14} className="text-black" />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-start sm:items-center">
                      <span className="text-xs font-bold text-gray-500 w-24">Bugün, 08:30</span>
                      <div className="flex-1 bg-gray-50 p-3 rounded-lg border border-gray-100 w-full">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-sm font-bold text-gray-900">Sabah Süt Beslemesi</p>
                            <p className="text-xs text-gray-500 mt-0.5">Personel: Ahmet Yılmaz</p>
                          </div>
                          <span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded">Tamamlandı</span>
                        </div>
                        <div className="mt-2 text-sm text-gray-900">
                          2.25 Litre süt tüketildi. İştah yerinde.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Timeline Item 2 */}
                  <div className="relative">
                    <div className="absolute -left-[33px] sm:-left-[41px] bg-white rounded-full p-1.5 border-4 border-white shadow-sm ring-1 ring-gray-200">
                      <Scale size={14} className="text-gray-900" />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-start sm:items-center">
                      <span className="text-xs font-bold text-gray-500 w-24">Dün, 14:00</span>
                      <div className="flex-1 bg-gray-50 p-3 rounded-lg border border-gray-100 w-full">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-sm font-bold text-gray-900">Kilo Kontrolü</p>
                            <p className="text-xs text-gray-500 mt-0.5">Otomatik Tartım İstasyonu</p>
                          </div>
                          <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded">+1.2kg</span>
                        </div>
                        <div className="mt-2 text-sm text-gray-900">
                          Güncel ağırlık: <span className="font-bold tabular-nums">125 kg</span>. Büyüme hızı normal seviyede.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Timeline Item 3 */}
                  <div className="relative">
                    <div className="absolute -left-[33px] sm:-left-[41px] bg-red-100 rounded-full p-1.5 border-4 border-white shadow-sm">
                      <Syringe size={14} className="text-red-600" />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-start sm:items-center">
                      <span className="text-xs font-bold text-gray-500 w-24">10 Mayıs</span>
                      <div className="flex-1 bg-gray-50 p-3 rounded-lg border border-gray-100 w-full">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-sm font-bold text-gray-900">Veteriner Kontrolü</p>
                            <p className="text-xs text-gray-500 mt-0.5">Dr. Selin Demir</p>
                          </div>
                        </div>
                        <div className="mt-2 text-sm text-gray-900">
                          Rutin sağlık kontrolü yapıldı. Genel durum iyi. Vitamin takviyesi yapıldı.
                        </div>
                        <div className="mt-2 flex gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 bg-gray-200 px-1.5 py-0.5 rounded">Vitamin ADE</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <button className="w-full mt-6 py-2 text-sm font-semibold text-gray-500 hover:text-gray-900 border border-gray-200 rounded-lg transition-colors flex items-center justify-center gap-2">
                  Daha Fazla Göster
                  <ChevronDown size={14} />
                </button>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CalfDetail;