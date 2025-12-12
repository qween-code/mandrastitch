import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Input from '../../components/Input';
import { api } from '../../lib/api';
import { SaleRecord, Customer } from '../../types';
import { 
  DollarSign, TrendingUp, Users, PlusCircle, X, Save,
  Search, Filter, Calendar, MoreVertical, CreditCard
} from 'lucide-react';

const SalesList = () => {
  const [sales, setSales] = useState<SaleRecord[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [newSale, setNewSale] = useState<Partial<SaleRecord>>({
      customer_id: '',
      date: new Date().toISOString().split('T')[0],
      amount_liters: 0,
      price_per_liter: 0,
      status: 'pending'
  });
  const [saveLoading, setSaveLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const [salesRes, custRes] = await Promise.all([
          api.sales.listSales(),
          api.sales.listCustomers()
      ]);
      if (salesRes.data) setSales(salesRes.data);
      if (custRes.data) setCustomers(custRes.data);
      setLoading(false);
    };
    fetchData();
  }, []);

  // Stats
  const totalRevenue = sales.reduce((sum, s) => sum + s.total_price, 0);
  const pendingRevenue = sales.filter(s => s.status === 'pending').reduce((sum, s) => sum + s.total_price, 0);
  const totalLiters = sales.reduce((sum, s) => sum + s.amount_liters, 0);

  const handleSave = async () => {
      if(!newSale.customer_id || !newSale.amount_liters || !newSale.price_per_liter) return alert("Eksik bilgi.");
      
      setSaveLoading(true);
      const total = (newSale.amount_liters || 0) * (newSale.price_per_liter || 0);
      
      const res = await api.sales.createSale({
          ...newSale as any,
          total_price: total
      });

      if(res.success && res.data) {
          setSales(prev => [...prev, res.data!]);
          setShowModal(false);
          setNewSale({
            customer_id: '',
            date: new Date().toISOString().split('T')[0],
            amount_liters: 0,
            price_per_liter: 0,
            status: 'pending'
          });
      }
      setSaveLoading(false);
  };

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
                <span className="font-bold text-gray-900 dark:text-white">Satış Yönetimi</span>
              </div>
              <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2">Süt Satış & Dağıtım</h1>
              <p className="text-gray-500">Müşteri siparişlerini, günlük süt teslimatlarını ve tahsilatları yönetin.</p>
            </div>
            
            <button 
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-black shadow-md shadow-primary/20 hover:bg-primary-hover transition-transform active:scale-95"
            >
              <PlusCircle size={20} />
              <span>Yeni Satış Ekle</span>
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-[#1e2c16] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 flex flex-col gap-2">
                  <div className="flex items-center justify-between text-gray-500 dark:text-gray-400">
                      <span className="font-bold">Toplam Gelir</span>
                      <DollarSign size={20} />
                  </div>
                  <div className="text-3xl font-black text-gray-900 dark:text-white">₺{totalRevenue.toLocaleString('tr-TR')}</div>
                  <div className="text-xs text-green-600 bg-green-50 w-fit px-2 py-1 rounded font-bold flex items-center gap-1">
                      <TrendingUp size={12} /> Bu ay
                  </div>
              </div>

              <div className="bg-white dark:bg-[#1e2c16] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 flex flex-col gap-2">
                  <div className="flex items-center justify-between text-gray-500 dark:text-gray-400">
                      <span className="font-bold">Bekleyen Ödeme</span>
                      <CreditCard size={20} />
                  </div>
                  <div className="text-3xl font-black text-orange-500">₺{pendingRevenue.toLocaleString('tr-TR')}</div>
                  <div className="text-xs text-orange-600 bg-orange-50 w-fit px-2 py-1 rounded font-bold">
                      Tahsilat Bekleniyor
                  </div>
              </div>

              <div className="bg-white dark:bg-[#1e2c16] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 flex flex-col gap-2">
                  <div className="flex items-center justify-between text-gray-500 dark:text-gray-400">
                      <span className="font-bold">Satılan Süt</span>
                      <Users size={20} />
                  </div>
                  <div className="text-3xl font-black text-gray-900 dark:text-white">{totalLiters} Lt</div>
                  <div className="text-xs text-gray-500 w-fit px-2 py-1 rounded font-bold">
                      Ort. ₺{(totalRevenue/totalLiters || 0).toFixed(2)} / Lt
                  </div>
              </div>
          </div>

          {/* Main List */}
          <div className="bg-white dark:bg-[#1e2c16] rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 overflow-hidden">
             
             {/* Toolbar */}
             <div className="p-4 border-b border-gray-100 dark:border-white/5 flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="relative w-full sm:w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input type="text" placeholder="Müşteri veya tarih ara..." className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-black/20 rounded-lg border-none text-sm font-medium focus:ring-2 focus:ring-primary/50" />
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-black/20 rounded-lg text-sm font-bold text-gray-600 dark:text-gray-300">
                        <Filter size={16} /> Durum
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-black/20 rounded-lg text-sm font-bold text-gray-600 dark:text-gray-300">
                        <Calendar size={16} /> Tarih
                    </button>
                </div>
             </div>

             <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-900 dark:text-white">
                    <thead className="bg-gray-50 dark:bg-black/20 text-xs uppercase text-gray-500 font-bold">
                        <tr>
                            <th className="px-6 py-4">Tarih</th>
                            <th className="px-6 py-4">Müşteri</th>
                            <th className="px-6 py-4">Miktar (Lt)</th>
                            <th className="px-6 py-4">Birim Fiyat</th>
                            <th className="px-6 py-4">Toplam Tutar</th>
                            <th className="px-6 py-4">Durum</th>
                            <th className="px-6 py-4 text-right">İşlem</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                        {loading ? (
                            <tr><td colSpan={7} className="text-center py-8">Yükleniyor...</td></tr>
                        ) : sales.slice().reverse().map(sale => (
                            <tr key={sale.id} className="hover:bg-gray-50 dark:hover:bg-white/5">
                                <td className="px-6 py-4 font-medium text-gray-500">{sale.date}</td>
                                <td className="px-6 py-4 font-bold">{sale.customer_name}</td>
                                <td className="px-6 py-4">{sale.amount_liters}</td>
                                <td className="px-6 py-4">₺{sale.price_per_liter}</td>
                                <td className="px-6 py-4 font-bold">₺{sale.total_price.toLocaleString('tr-TR')}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${sale.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                                        {sale.status === 'paid' ? 'Ödendi' : 'Bekliyor'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-gray-400 hover:text-gray-900"><MoreVertical size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
          </div>
        </div>
      </main>

      {/* New Sale Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in-up">
            <div className="bg-white dark:bg-[#1e2c16] rounded-2xl shadow-2xl max-w-lg w-full p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Yeni Satış Kaydı</h3>
                    <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-900">
                        <X size={24} />
                    </button>
                </div>
                
                <div className="flex flex-col gap-4 mb-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Müşteri</label>
                        <select 
                            className="w-full h-12 px-4 bg-gray-50 dark:bg-black/20 rounded-xl border border-transparent focus:border-primary outline-none"
                            value={newSale.customer_id}
                            onChange={e => setNewSale({...newSale, customer_id: e.target.value})}
                        >
                            <option value="">Seçiniz...</option>
                            {customers.map(c => (
                                <option key={c.id} value={c.id}>{c.name} ({c.type})</option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Miktar (Lt)</label>
                            <input 
                                type="number" 
                                className="w-full h-12 px-4 bg-gray-50 dark:bg-black/20 rounded-xl border border-transparent focus:border-primary outline-none"
                                value={newSale.amount_liters}
                                onChange={e => setNewSale({...newSale, amount_liters: Number(e.target.value)})}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Birim Fiyat (TL)</label>
                            <input 
                                type="number" 
                                className="w-full h-12 px-4 bg-gray-50 dark:bg-black/20 rounded-xl border border-transparent focus:border-primary outline-none"
                                value={newSale.price_per_liter}
                                onChange={e => setNewSale({...newSale, price_per_liter: Number(e.target.value)})}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                         <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Ödeme Durumu</label>
                         <div className="flex gap-4">
                             <label className="flex items-center gap-2 cursor-pointer">
                                 <input type="radio" name="status" checked={newSale.status === 'pending'} onChange={() => setNewSale({...newSale, status: 'pending'})} />
                                 <span>Bekliyor</span>
                             </label>
                             <label className="flex items-center gap-2 cursor-pointer">
                                 <input type="radio" name="status" checked={newSale.status === 'paid'} onChange={() => setNewSale({...newSale, status: 'paid'})} />
                                 <span>Ödendi</span>
                             </label>
                         </div>
                    </div>

                    <div className="p-4 bg-gray-50 dark:bg-black/20 rounded-xl flex justify-between items-center">
                        <span className="font-bold text-gray-500">Toplam Tutar:</span>
                        <span className="text-2xl font-black text-gray-900 dark:text-white">
                            ₺{((newSale.amount_liters || 0) * (newSale.price_per_liter || 0)).toLocaleString()}
                        </span>
                    </div>
                </div>

                <button 
                    onClick={handleSave}
                    disabled={saveLoading}
                    className="w-full py-3 bg-primary hover:bg-primary-hover text-black font-bold rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-70"
                >
                    {saveLoading ? 'Kaydediliyor...' : 'Kaydet'} <Save size={20} />
                </button>
            </div>
        </div>
      )}

    </div>
  );
};

export default SalesList;