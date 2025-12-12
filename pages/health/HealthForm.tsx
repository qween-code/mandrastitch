import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check, Save } from 'lucide-react';
import Input from '../../components/Input';
import { api } from '../../lib/api';
import { Cattle, HealthRecord, HealthEventType } from '../../types';

const HealthForm = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const cattleIdParam = searchParams.get('cattle_id') || '';

  const [loading, setLoading] = useState(false);
  const [cattleList, setCattleList] = useState<Cattle[]>([]);
  
  const [formData, setFormData] = useState<Partial<HealthRecord>>({
    cattle_id: cattleIdParam, // Pre-fill from URL
    type: 'treatment',
    title: '',
    detail: '',
    status: 'active',
    performer: '',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    const fetchCattle = async () => {
      const { data } = await api.cattle.list();
      if (data) setCattleList(data);
    };
    fetchCattle();
  }, []);

  const handleSave = async () => {
    if (!formData.cattle_id || !formData.title) {
        alert('Lütfen hayvan seçimi yapın ve başlık girin.');
        return;
    }

    setLoading(true);
    try {
        const selectedCattle = cattleList.find(c => c.id === formData.cattle_id);
        
        await api.health.create({
            ...formData,
            cattle_tag: selectedCattle?.tag_number || 'Bilinmiyor',
            cattle_name: selectedCattle?.name,
        } as any);

        navigate('/health');
    } catch (e) {
        alert('Hata oluştu');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-light flex justify-center p-6">
       <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 h-fit">
            <div className="mb-6 border-b border-gray-100 pb-4 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-black text-gray-900">Yeni Sağlık Kaydı</h1>
                    <p className="text-gray-500 text-sm">Hayvanlara uygulanan tedavi veya aşıları girin.</p>
                </div>
                <button onClick={() => navigate('/health')} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
                    <ArrowLeft size={20} />
                </button>
            </div>

            <div className="flex flex-col gap-6">
                
                {/* Animal Selection */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-gray-900">Hayvan Seçimi</label>
                    <select 
                        className="w-full h-14 px-4 rounded-xl border border-input-border bg-white text-gray-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                        value={formData.cattle_id}
                        onChange={e => setFormData({...formData, cattle_id: e.target.value})}
                    >
                        <option value="">Hayvan Seçiniz...</option>
                        {cattleList.map(c => (
                            <option key={c.id} value={c.id}>{c.tag_number} - {c.name || 'İsimsiz'} ({c.status})</option>
                        ))}
                    </select>
                </div>

                {/* Record Type */}
                <div className="grid grid-cols-3 gap-4">
                    {['treatment', 'vaccine', 'checkup'].map(type => (
                        <label key={type} className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-all ${formData.type === type ? 'bg-primary/10 border-primary text-primary font-bold' : 'bg-gray-50 border-gray-100 text-gray-500'}`}>
                            <input type="radio" className="hidden" name="type" checked={formData.type === type} onChange={() => setFormData({...formData, type: type as HealthEventType})} />
                            <span className="capitalize">{type === 'treatment' ? 'Tedavi' : type === 'vaccine' ? 'Aşı' : 'Kontrol'}</span>
                        </label>
                    ))}
                </div>

                <Input 
                    label="Başlık / Tanı" 
                    placeholder="Örn: Mastitis, Şap Aşısı..."
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                />

                <Input 
                    label="Detay / Uygulanan İlaç" 
                    placeholder="Örn: Antibiyotik 20ml..."
                    value={formData.detail}
                    onChange={e => setFormData({...formData, detail: e.target.value})}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input 
                        label="Tarih" 
                        type="date"
                        value={formData.date}
                        onChange={e => setFormData({...formData, date: e.target.value})}
                    />
                    <Input 
                        label="Uygulayan Personel / Veteriner" 
                        placeholder="Örn: Dr. Ali Yılmaz"
                        value={formData.performer}
                        onChange={e => setFormData({...formData, performer: e.target.value})}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-gray-900">Durum</label>
                    <select 
                        className="w-full h-14 px-4 rounded-xl border border-input-border bg-white text-gray-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                        value={formData.status}
                        onChange={e => setFormData({...formData, status: e.target.value as any})}
                    >
                        <option value="active">Aktif (Devam Ediyor)</option>
                        <option value="completed">Tamamlandı</option>
                        <option value="planned">Planlandı (Gelecek)</option>
                    </select>
                </div>

                <button 
                    onClick={handleSave}
                    disabled={loading}
                    className="mt-4 flex items-center justify-center gap-2 w-full h-14 bg-primary hover:bg-primary-hover text-black font-bold text-lg rounded-xl shadow-lg shadow-primary/20 transition-all disabled:opacity-70"
                >
                    {loading ? 'Kaydediliyor...' : 'Kaydı Oluştur'} <Check size={20} />
                </button>

            </div>
       </div>
    </div>
  );
};

export default HealthForm;