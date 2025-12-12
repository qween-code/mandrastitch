import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { api } from '../../lib/api';
import { MilkRecord, Cattle } from '../../types';
import { 
  Factory, Droplet, TrendingUp, TrendingDown, DollarSign, 
  Calendar, Filter, Download
} from 'lucide-react';

const ProductionDashboard = () => {
  const [milkRecords, setMilkRecords] = useState<MilkRecord[]>([]);
  const [cattle, setCattle] = useState<Cattle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [milkRes, cattleRes] = await Promise.all([
        api.milk.listAll(),
        api.cattle.list()
      ]);

      if (milkRes.data) setMilkRecords(milkRes.data);
      if (cattleRes.data) setCattle(cattleRes.data);
      setLoading(false);
    };
    fetchData();
  }, []);

  // --- Calculations ---

  // 1. Total Production Today
  const today = new Date().toISOString().split('T')[0];
  const todayRecords = milkRecords.filter(r => r.date === today);
  const totalMilkToday = todayRecords.reduce((sum, r) => sum + r.amount, 0);

  // 2. Average per Cow (Milking Cows only)
  const milkingCowsCount = cattle.filter(c => c.status === 'active').length || 1;
  const avgPerCow = totalMilkToday / milkingCowsCount;

  // 3. Mock Revenue (e.g., 20 TL per liter)
  const estimatedRevenue = totalMilkToday * 20;

  // 4. Daily Production (Last 7 Days) for Chart
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push(d.toISOString().split('T')[0]);
    }
    return days;
  };
  
  const last7Days = getLast7Days();
  const chartData = last7Days.map(date => {
    const total = milkRecords
      .filter(r => r.date === date)
      .reduce((sum, r) => sum + r.amount, 0);
    return { date, total };
  });

  const maxChartVal = Math.max(...chartData.map(d => d.total)) || 100;

  // 5. Top Cows
  const topCows = cattle
    .filter(c => c.status === 'active')
    .sort((a, b) => (b.daily_milk_avg || 0) - (a.daily_milk_avg || 0))
    .slice(0, 5);

  return (
    <div className="flex h-screen w-full bg-bg-light dark:bg-bg-dark">
      <Sidebar />
      <main className="flex-1 lg:ml-72 flex flex-col h-full overflow-y-auto">
        <div className="max-w-[1600px] mx-auto w-full p-6 md:p-8 flex flex-col gap-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2 text-gray-500 text-sm">
                <span>Ana Sayfa</span>
                <span>/</span>
                <span className="font-bold text-gray-900 dark:text-white">Üretim Paneli</span>
              </div>
              <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2">Süt Üretim Analizi</h1>
              <p className="text-gray-500">Günlük üretim verileri, verimlilik analizleri ve gelir tahminleri.</p>
            </div>
            
            <div className="flex gap-2">
                <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#1e2c16] border border-gray-200 dark:border-white/10 rounded-lg text-sm font-bold text-gray-700 dark:text-white hover:bg-gray-50">
                    <Calendar size={18} /> Bu Hafta
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-primary text-black rounded-lg text-sm font-bold hover:bg-primary-hover shadow-lg shadow-primary/20">
                    <Download size={18} /> Rapor Al
                </button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Total Milk */}
            <div className="bg-white dark:bg-[#1e2c16] p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Droplet size={64} className="text-blue-500" />
                </div>
                <div className="flex flex-col gap-1 relative z-10">
                    <p className="text-sm font-bold text-gray-500">Günlük Toplam Üretim</p>
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white">{totalMilkToday.toFixed(1)} <span className="text-lg font-medium text-gray-400">Lt</span></h2>
                    <div className="flex items-center gap-1 text-green-600 text-xs font-bold mt-2 bg-green-50 w-fit px-2 py-1 rounded">
                        <TrendingUp size={14} /> %5.2 Artış
                    </div>
                </div>
            </div>

             {/* Avg per Cow */}
             <div className="bg-white dark:bg-[#1e2c16] p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Factory size={64} className="text-purple-500" />
                </div>
                <div className="flex flex-col gap-1 relative z-10">
                    <p className="text-sm font-bold text-gray-500">Hayvan Başı Ortalama</p>
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white">{avgPerCow.toFixed(1)} <span className="text-lg font-medium text-gray-400">Lt</span></h2>
                    <div className="flex items-center gap-1 text-gray-500 text-xs font-medium mt-2">
                        {milkingCowsCount} aktif sağmal inek
                    </div>
                </div>
            </div>

            {/* Quality Score */}
            <div className="bg-white dark:bg-[#1e2c16] p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Droplet size={64} className="text-yellow-500" />
                </div>
                <div className="flex flex-col gap-1 relative z-10">
                    <p className="text-sm font-bold text-gray-500">Kalite (Yağ/Protein)</p>
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white">%3.8 <span className="text-lg font-medium text-gray-400">/ %3.2</span></h2>
                    <div className="flex items-center gap-1 text-yellow-600 text-xs font-bold mt-2 bg-yellow-50 w-fit px-2 py-1 rounded">
                        Standart Üstü
                    </div>
                </div>
            </div>

            {/* Revenue */}
            <div className="bg-white dark:bg-[#1e2c16] p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <DollarSign size={64} className="text-green-500" />
                </div>
                <div className="flex flex-col gap-1 relative z-10">
                    <p className="text-sm font-bold text-gray-500">Tahmini Günlük Gelir</p>
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white">₺{estimatedRevenue.toLocaleString()}</h2>
                    <div className="flex items-center gap-1 text-gray-400 text-xs font-medium mt-2">
                        Litre fiyatı: ₺20.00 baz alındı
                    </div>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Chart Section */}
            <div className="lg:col-span-2 bg-white dark:bg-[#1e2c16] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">Son 7 Günlük Üretim</h3>
                </div>
                
                <div className="h-64 flex items-end justify-between gap-4">
                    {chartData.map((d, i) => (
                        <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
                            <div className="w-full bg-gray-100 dark:bg-white/5 rounded-t-lg relative h-48 flex items-end overflow-hidden">
                                <div 
                                    className={`w-full ${i === 6 ? 'bg-primary' : 'bg-primary/60 group-hover:bg-primary'} transition-all duration-500 rounded-t-lg`}
                                    style={{ height: `${(d.total / (maxChartVal * 1.2)) * 100}%` }}
                                ></div>
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 font-bold">
                                    {d.total} Lt
                                </div>
                            </div>
                            <span className="text-xs font-bold text-gray-400">
                                {new Date(d.date).toLocaleDateString('tr-TR', { weekday: 'short' })}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Top Cows List */}
            <div className="bg-white dark:bg-[#1e2c16] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 flex flex-col">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">En Verimli İnekler</h3>
                <div className="flex flex-col gap-4 overflow-y-auto pr-2">
                    {topCows.map((cow, i) => (
                        <div key={cow.id} className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-white/5 rounded-xl transition-colors">
                            <div className="font-black text-gray-300 text-lg w-4">{i + 1}</div>
                            <div className="w-10 h-10 rounded-full bg-gray-200 bg-cover bg-center border border-gray-100" style={{backgroundImage: `url(${cow.image_url})`}}></div>
                            <div className="flex-1">
                                <p className="text-sm font-bold text-gray-900 dark:text-white">{cow.tag_number}</p>
                                <p className="text-xs text-gray-500">{cow.breed}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-black text-primary">{cow.daily_milk_avg} Lt</p>
                                <p className="text-[10px] text-gray-400">Günlük</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

          </div>

          {/* Recent Records Table */}
          <div className="bg-white dark:bg-[#1e2c16] rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 overflow-hidden">
             <div className="px-6 py-4 border-b border-gray-100 dark:border-white/5 flex justify-between items-center">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Son Süt Kayıtları</h3>
                <button className="text-sm font-bold text-primary hover:text-green-600">Tümünü Gör</button>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 dark:bg-black/20 text-gray-500 font-bold uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3">Tarih</th>
                            <th className="px-6 py-3">İnek</th>
                            <th className="px-6 py-3">Miktar</th>
                            <th className="px-6 py-3">Not</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                        {milkRecords.slice(-5).reverse().map(record => {
                            const c = cattle.find(x => x.id === record.cattle_id);
                            return (
                                <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-white/5">
                                    <td className="px-6 py-3 font-medium text-gray-900 dark:text-white">{record.date}</td>
                                    <td className="px-6 py-3 flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-cover" style={{backgroundImage: `url(${c?.image_url})`}}></div>
                                        <span className="font-bold">{c?.tag_number || 'Bilinmiyor'}</span>
                                    </td>
                                    <td className="px-6 py-3 font-bold text-gray-900 dark:text-white">{record.amount} Lt</td>
                                    <td className="px-6 py-3 text-gray-500 italic">{record.note || '-'}</td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default ProductionDashboard;