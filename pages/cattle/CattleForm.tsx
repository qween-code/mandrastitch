import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check, ChevronRight, Save, Info, CheckCircle2, Trash2 } from 'lucide-react';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { api } from '../../lib/api';
import { Cattle } from '../../types';

const CattleForm = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // Get ID if in edit mode
  const [searchParams] = useSearchParams();
  const defaultStatus = searchParams.get('status') || 'active'; // Handle query params
  const motherIdParam = searchParams.get('mother_id') || '';

  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [parentTags, setParentTags] = useState({mother: '', father: ''}); // For display purposes if needed
  
  const [formData, setFormData] = useState<Partial<Cattle>>({
    tag_number: '',
    name: '',
    breed: 'Holstein',
    gender: 'female',
    birth_date: '',
    status: defaultStatus as any, // Set initial status from URL
    weight: 0,
    daily_milk_avg: 0,
    group: '',
    mother_id: motherIdParam,
    father_id: '',
    image_url: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?q=80&w=600'
  });

  const isEditMode = Boolean(id);

  // Fetch data if in Edit Mode
  useEffect(() => {
    if (isEditMode && id) {
      const fetchCattle = async () => {
        setLoading(true);
        const { data } = await api.cattle.get(id);
        if (data) {
          setFormData(data);
        }
        setLoading(false);
      };
      fetchCattle();
    } else if (motherIdParam) {
        // Fetch Mother info to maybe pre-fill breed or display mother tag
        const fetchMother = async () => {
            const { data } = await api.cattle.get(motherIdParam);
            if(data) {
                setParentTags(prev => ({...prev, mother: data.tag_number}));
                setFormData(prev => ({...prev, breed: data.breed})); // Auto inherit breed
            }
        };
        fetchMother();
    }
  }, [id, isEditMode, motherIdParam]);

  const PRESET_BREEDS = [
    { name: 'Holstein', type: 'Sütçü', img: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?q=80&w=200' },
    { name: 'Simental', type: 'Kombine', img: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?q=80&w=200' },
    { name: 'Jersey', type: 'Yüksek Yağ', img: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=200' },
    { name: 'Angus', type: 'Etçi', img: 'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?q=80&w=200' },
  ];

  const handleSave = async () => {
    if (!formData.tag_number) return alert('Küpe numarası zorunludur.');
    
    setLoading(true);
    try {
      const payload = {
        ...formData,
        weight: Number(formData.weight) || 0,
        daily_milk_avg: Number(formData.daily_milk_avg) || 0,
      };

      if (isEditMode && id) {
        // Update existing
        await api.cattle.update(id, payload);
      } else {
        // Create new
        await api.cattle.create(payload as any);
      }
      
      // Determine where to go back based on status
      if (formData.status === 'young') {
          navigate('/calves');
      } else {
          navigate('/cattle');
      }
      
    } catch (e) {
      alert('İşlem sırasında bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  // Check if current breed is a preset
  const isPresetBreed = PRESET_BREEDS.some(b => b.name === formData.breed);

  if (loading && isEditMode) {
      return <div className="flex h-screen items-center justify-center bg-bg-light text-text-main">Yükleniyor...</div>;
  }

  // Calculate title based on status
  const getTitle = () => {
      if(isEditMode) return 'Kayıt Düzenle';
      if(formData.status === 'young') return 'Yeni Buzağı Ekle';
      return 'Yeni Sığır Ekle';
  }

  return (
    <div className="min-h-screen bg-bg-light flex flex-col lg:flex-row">
      
      {/* Left: Form Area */}
      <div className="flex-1 p-6 lg:p-12 xl:p-16 flex flex-col bg-white overflow-y-auto shadow-xl lg:shadow-none z-10">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <span className="cursor-pointer hover:text-primary" onClick={() => navigate(formData.status === 'young' ? '/calves' : '/cattle')}>
                {formData.status === 'young' ? 'Buzağılar' : 'Sığırlar'}
            </span>
            <ChevronRight size={14} />
            <span className="font-bold text-gray-900">{isEditMode ? 'Düzenle' : 'Yeni Kayıt'}</span>
          </div>
          <h1 className="text-3xl font-black text-gray-900">{getTitle()}</h1>
          <p className="text-gray-500 mt-2">
            {isEditMode ? 'Aşağıdaki bilgileri güncelleyerek kaydedin.' : 'Sürüye yeni bir üye eklemek için aşağıdaki adımları tamamlayın.'}
          </p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-between mb-10 w-full max-w-[600px]">
          <div className={`flex flex-col items-center gap-2 group cursor-pointer`} onClick={() => setStep(1)}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${step >= 1 ? 'border-primary bg-primary text-black shadow-[0_0_15px_rgba(91,236,19,0.3)]' : 'border-gray-200 text-gray-400'}`}>
              <span className="material-symbols-outlined font-bold text-lg">1</span>
            </div>
            <span className={`text-sm font-bold ${step >= 1 ? 'text-gray-900' : 'text-gray-400'}`}>Temel Bilgiler</span>
          </div>
          <div className={`flex-1 h-0.5 mx-4 ${step >= 2 ? 'bg-primary' : 'bg-gray-200'}`}></div>
          <div className={`flex flex-col items-center gap-2 group cursor-pointer`} onClick={() => step >= 2 && setStep(2)}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${step >= 2 ? 'border-primary bg-primary text-black shadow-[0_0_15px_rgba(91,236,19,0.3)]' : 'border-gray-200 text-gray-400'}`}>
              <span className="material-symbols-outlined font-bold text-lg">2</span>
            </div>
            <span className={`text-sm font-bold ${step >= 2 ? 'text-gray-900' : 'text-gray-400'}`}>Özellikler</span>
          </div>
          <div className={`flex-1 h-0.5 mx-4 ${step >= 3 ? 'bg-primary' : 'bg-gray-200'}`}></div>
          <div className={`flex flex-col items-center gap-2 group cursor-pointer`} onClick={() => step >= 3 && setStep(3)}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${step >= 3 ? 'border-primary bg-primary text-black shadow-[0_0_15px_rgba(91,236,19,0.3)]' : 'border-gray-200 text-gray-400'}`}>
              <span className="material-symbols-outlined font-bold text-lg">3</span>
            </div>
            <span className={`text-sm font-bold ${step >= 3 ? 'text-gray-900' : 'text-gray-400'}`}>Onay</span>
          </div>
        </div>

        {/* Form Steps */}
        <div className="flex-1 max-w-3xl">
          {step === 1 && (
            <div className="flex flex-col gap-8 animate-fade-in-up">
              {/* Identity Section */}
              <div className="rounded-2xl border border-input-border bg-bg-light p-6 shadow-sm">
                <div className="mb-5 flex items-center gap-3 border-b border-gray-200 pb-4">
                  <span className="material-symbols-outlined text-primary text-2xl">badge</span>
                  <h3 className="text-lg font-bold text-gray-900">Kimlik Bilgileri</h3>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <Input 
                    label="Küpe Numarası (TR-XX)" 
                    placeholder="TR-35-XXXXXX"
                    value={formData.tag_number}
                    onChange={e => setFormData({...formData, tag_number: e.target.value})} 
                    className="font-mono bg-white"
                    icon={<span className="material-symbols-outlined text-gray-400">qr_code_scanner</span>}
                  />
                  <Input 
                    label="İsim (Opsiyonel)" 
                    placeholder="Örn: Sarıkız"
                    className="bg-white"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-sm font-semibold text-gray-900">Cinsiyet</label>
                    <div className="flex w-full rounded-lg bg-gray-200 p-1">
                      <label className={`flex-1 flex items-center justify-center gap-2 rounded-md py-2.5 text-sm font-bold cursor-pointer transition-all ${formData.gender === 'female' ? 'bg-white text-gray-900 shadow-sm ring-1 ring-black/5' : 'text-gray-500 hover:text-gray-900'}`}>
                        <input type="radio" name="gender" className="hidden" checked={formData.gender === 'female'} onChange={() => setFormData({...formData, gender: 'female'})} />
                        <span className="material-symbols-outlined text-pink-500">female</span> Dişi
                      </label>
                      <label className={`flex-1 flex items-center justify-center gap-2 rounded-md py-2.5 text-sm font-bold cursor-pointer transition-all ${formData.gender === 'male' ? 'bg-white text-gray-900 shadow-sm ring-1 ring-black/5' : 'text-gray-500 hover:text-gray-900'}`}>
                        <input type="radio" name="gender" className="hidden" checked={formData.gender === 'male'} onChange={() => setFormData({...formData, gender: 'male'})} />
                        <span className="material-symbols-outlined text-blue-500">male</span> Erkek
                      </label>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-sm font-semibold text-gray-900">Doğum Tarihi</label>
                    <input 
                      type="date" 
                      className="w-full h-14 px-4 rounded-xl border border-input-border bg-white text-gray-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                      value={formData.birth_date}
                      onChange={e => setFormData({...formData, birth_date: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              {/* Breed Section */}
              <div className="rounded-2xl border border-input-border bg-bg-light p-6 shadow-sm">
                <div className="mb-5 flex items-center gap-3 border-b border-gray-200 pb-4">
                  <span className="material-symbols-outlined text-primary text-2xl">pets</span>
                  <h3 className="text-lg font-bold text-gray-900">Irk Seçimi</h3>
                </div>
                
                {/* Presets Grid */}
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4 mb-4">
                  {PRESET_BREEDS.map(breed => (
                    <label key={breed.name} className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border-2 bg-white transition-all hover:shadow-md ${formData.breed === breed.name ? 'border-primary shadow-md' : 'border-transparent hover:border-gray-300'}`}>
                      <input 
                        type="radio" 
                        name="breed" 
                        className="peer sr-only" 
                        checked={formData.breed === breed.name}
                        onChange={() => setFormData({...formData, breed: breed.name})}
                      />
                      {formData.breed === breed.name && (
                        <div className="absolute right-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-black">
                          <CheckCircle2 size={16} />
                        </div>
                      )}
                      <div className="aspect-[4/3] w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${breed.img})` }}></div>
                      <div className="flex flex-col items-center bg-gray-50 p-3">
                        <span className="text-sm font-bold text-gray-900">{breed.name}</span>
                        <span className="text-xs text-gray-500">{breed.type}</span>
                      </div>
                    </label>
                  ))}
                </div>

                {/* Custom Breed Input */}
                <div className="mt-4">
                  <label className="text-sm font-semibold text-gray-900 mb-2 block">
                    Veya başka bir ırk yazın:
                  </label>
                  <input 
                    type="text"
                    className={`w-full h-12 px-4 rounded-xl border ${!isPresetBreed && formData.breed ? 'border-primary ring-1 ring-primary' : 'border-input-border'} bg-white text-gray-900 focus:outline-none`}
                    placeholder="Örn: Yerli Kara"
                    value={isPresetBreed ? '' : formData.breed}
                    onChange={(e) => setFormData({...formData, breed: e.target.value})}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-8 animate-fade-in-up">
               {/* Origin & Stats */}
               <div className="rounded-2xl border border-input-border bg-bg-light p-6 shadow-sm">
                <div className="mb-5 flex items-center gap-3 border-b border-gray-200 pb-4">
                  <span className="material-symbols-outlined text-primary text-2xl">genetics</span>
                  <h3 className="text-lg font-bold text-gray-900">Fiziksel Özellikler & Durum</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input 
                    label="Canlı Ağırlık (kg)" 
                    type="number"
                    placeholder="0"
                    className="bg-white"
                    value={formData.weight}
                    onChange={e => setFormData({...formData, weight: Number(e.target.value)})}
                    rightElement={<span className="text-sm font-bold text-gray-400">kg</span>}
                  />
                  
                  {/* Show Milk avg only for Cows, not Calves */}
                  {formData.status !== 'young' && (
                    <Input 
                      label="Günlük Süt Ortalaması (Lt)" 
                      type="number"
                      placeholder="0"
                      className="bg-white"
                      value={formData.daily_milk_avg}
                      onChange={e => setFormData({...formData, daily_milk_avg: Number(e.target.value)})}
                      rightElement={<span className="text-sm font-bold text-gray-400">Lt</span>}
                    />
                  )}
                  
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-gray-900">Durum</label>
                    <select 
                        className="w-full h-14 px-4 rounded-xl border border-input-border bg-white text-gray-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                        value={formData.status}
                        onChange={e => setFormData({...formData, status: e.target.value as any})}
                    >
                        <option value="active">Sağımda (Aktif)</option>
                        <option value="dry">Kuruda</option>
                        <option value="sick">Hasta/Tedavide</option>
                        <option value="young">Buzağı</option>
                    </select>
                  </div>

                  <Input 
                    label="Grup / Padok" 
                    placeholder="Örn: A Grubu"
                    className="bg-white"
                    value={formData.group}
                    onChange={e => setFormData({...formData, group: e.target.value})}
                  />

                  {/* Parent Info - Added for Calves mainly */}
                   <div className="md:col-span-2 grid grid-cols-2 gap-6">
                      <Input 
                        label="Anne Küpe No" 
                        placeholder="TR-XX-XXXX"
                        className="bg-white"
                        value={parentTags.mother || formData.mother_id} // Show Tag if known, else ID
                        onChange={e => setFormData({...formData, mother_id: e.target.value})}
                      />
                       <Input 
                        label="Baba Küpe No" 
                        placeholder="TR-XX-XXXX"
                        className="bg-white"
                        value={formData.father_id}
                        onChange={e => setFormData({...formData, father_id: e.target.value})}
                      />
                   </div>
                  
                  <div className="md:col-span-2">
                    <Input 
                        label="Görsel URL (Opsiyonel)" 
                        placeholder="https://..."
                        className="bg-white"
                        value={formData.image_url}
                        onChange={e => setFormData({...formData, image_url: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col items-center justify-center text-center space-y-6 py-10 animate-fade-in-up">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-4 shadow-lg shadow-green-100/50">
                <Check size={40} strokeWidth={3} />
              </div>
              <h3 className="text-2xl font-black text-gray-900">{isEditMode ? 'Güncellemeye Hazır!' : 'Kaydetmeye Hazır!'}</h3>
              <p className="text-gray-500 max-w-sm">
                Girdiğiniz bilgileri kontrol ettik. <strong>{formData.tag_number}</strong> küpe numaralı sığır {isEditMode ? 'güncellenecek' : 'sisteme eklenecek'}.
              </p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 z-40 mt-10 flex items-center justify-between rounded-xl bg-[#131811] p-4 shadow-xl backdrop-blur-md">
          <button 
            disabled={step === 1} 
            onClick={() => setStep(s => s - 1)}
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft size={16} /> Geri
          </button>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white hover:bg-white/10">
              <Save size={16} /> Taslak
            </button>
            {step < 3 ? (
              <button 
                onClick={() => setStep(s => s + 1)}
                className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2 text-sm font-bold text-black shadow-glow hover:bg-primary-hover transition-all"
              >
                Sonraki Adım <ChevronRight size={16} />
              </button>
            ) : (
              <button 
                onClick={handleSave}
                disabled={loading}
                className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2 text-sm font-bold text-black shadow-glow hover:bg-primary-hover transition-all disabled:opacity-70"
              >
                {loading ? 'İşleniyor...' : (isEditMode ? 'Güncelle' : 'Kaydı Tamamla')} <Check size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Right: Live Preview Panel */}
      <div className="hidden lg:flex w-1/3 bg-[#f0f2f5] border-l border-gray-200 p-8 flex-col gap-6 sticky top-0 h-screen overflow-y-auto">
        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500">Önizleme Kartı</h2>
        
        {/* Dynamic Card */}
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg border border-gray-100 transition-all">
          <div className="relative h-48 w-full bg-gray-200">
            {/* Background Image of Breed */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-all duration-500" 
              style={{ 
                backgroundImage: `url(${formData.image_url})`
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            
            {/* Status Badges */}
            <div className="absolute left-4 top-4 flex gap-2">
              <span className="rounded-full bg-white/20 px-2 py-1 text-xs font-bold text-white backdrop-blur-sm">
                {formData.status === 'active' ? 'Aktif' : formData.status === 'dry' ? 'Kuru' : formData.status === 'young' ? 'Buzağı' : 'Hasta'}
              </span>
              {isEditMode ? (
                  <span className="rounded-full bg-blue-500 px-2 py-1 text-xs font-bold text-white">Düzenleniyor</span>
              ) : (
                  <span className="rounded-full bg-primary px-2 py-1 text-xs font-bold text-black">Yeni</span>
              )}
            </div>
            
            {/* Bottom Info */}
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-2xl font-black text-white tracking-tight">{formData.tag_number || 'TR-XX-XXXXXX'}</h3>
              <p className="text-sm font-medium text-gray-300">{formData.name || 'İsimsiz'} • {formData.breed}</p>
            </div>
          </div>

          {/* Card Body */}
          <div className="flex flex-col gap-4 p-5">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex flex-col">
                <span className="text-xs text-gray-500">Cinsiyet</span>
                <div className="flex items-center gap-1 font-bold text-gray-900 capitalize">
                  {formData.gender === 'female' ? <span className="material-symbols-outlined text-pink-500 text-[18px]">female</span> : <span className="material-symbols-outlined text-blue-500 text-[18px]">male</span>}
                  {formData.gender === 'female' ? 'Dişi' : 'Erkek'}
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xs text-gray-500">Grup</span>
                <span className="font-bold text-gray-900">{formData.group || '-'}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3 rounded-lg bg-gray-50 p-3">
                <div className="rounded-md bg-white p-1.5 shadow-sm">
                  <span className="material-symbols-outlined text-primary text-[20px]">monitor_weight</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500">Ağırlık</span>
                  <span className="text-sm font-bold text-gray-900">{formData.weight || '-'} kg</span>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg bg-gray-50 p-3">
                <div className="rounded-md bg-white p-1.5 shadow-sm">
                  <span className="material-symbols-outlined text-primary text-[20px]">water_drop</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500">Süt/Gün</span>
                  <span className="text-sm font-bold text-gray-900">{formData.daily_milk_avg || '-'} lt</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Helper Tip */}
        <div className="rounded-xl bg-blue-50 p-4 text-blue-900 border border-blue-100">
          <div className="flex items-start gap-3">
            <Info size={20} className="shrink-0 mt-0.5" />
            <div className="flex flex-col gap-1">
              <p className="text-sm font-bold">İpucu</p>
              <p className="text-xs leading-relaxed opacity-90">
                Küpe numarası Tarım Bakanlığı veritabanı formatına (TR-XX-XXXXXX) uygun olmalıdır.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default CattleForm;