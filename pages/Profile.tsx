import React from 'react';
import { 
  User, Lock, Bell, History, Camera, Edit2, 
  MapPin, Calendar, Mail, Phone, BadgeCheck, Save
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Input from '../components/Input';
import Button from '../components/Button';

const Profile = () => {
  return (
    <div className="flex h-screen w-full bg-bg-light dark:bg-bg-dark">
      <Sidebar />
      
      <main className="flex-1 lg:ml-72 flex flex-col h-full relative overflow-hidden">
        {/* Mobile Header (simplified) */}
        <header className="lg:hidden p-4 bg-white dark:bg-bg-dark border-b flex justify-between items-center">
          <span className="font-bold text-lg">Mandra</span>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-[1200px] mx-auto p-4 md:p-8 lg:p-12 pb-24">
            
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 mb-6 text-sm text-gray-500">
              <span className="hover:text-primary cursor-pointer">Anasayfa</span>
              <span>/</span>
              <span className="font-medium text-gray-900 dark:text-white">Profil Ayarları</span>
            </nav>

            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-2">Profil Ayarları</h1>
              <p className="text-gray-500 text-lg">Hesap bilgilerinizi, güvenliğinizi ve tercihlerinizi buradan yönetin.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 items-start">
              
              {/* Settings Nav */}
              <div className="w-full lg:w-64 flex-shrink-0 lg:sticky lg:top-4 z-10">
                <div className="bg-white dark:bg-bg-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                   <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible">
                      <button className="flex items-center gap-3 px-5 py-4 w-full text-left bg-primary/10 border-l-4 border-primary text-gray-900 font-bold whitespace-nowrap">
                        <User size={20} /> Kişisel Bilgiler
                      </button>
                      <button className="flex items-center gap-3 px-5 py-4 w-full text-left hover:bg-gray-50 text-gray-500 border-l-4 border-transparent font-medium whitespace-nowrap">
                        <Lock size={20} /> Güvenlik
                      </button>
                      <button className="flex items-center gap-3 px-5 py-4 w-full text-left hover:bg-gray-50 text-gray-500 border-l-4 border-transparent font-medium whitespace-nowrap">
                        <Bell size={20} /> Bildirimler
                      </button>
                      <button className="flex items-center gap-3 px-5 py-4 w-full text-left hover:bg-gray-50 text-gray-500 border-l-4 border-transparent font-medium whitespace-nowrap">
                        <History size={20} /> İşlem Geçmişi
                      </button>
                   </div>
                </div>
              </div>

              {/* Forms */}
              <div className="flex-1 w-full space-y-8">
                
                {/* Profile Header Card */}
                <section className="bg-white dark:bg-bg-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 md:p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                  
                  <div className="flex flex-col md:flex-row gap-6 items-center md:items-start relative z-10">
                    <div className="relative group cursor-pointer">
                      <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg bg-gray-200 overflow-hidden">
                        <img src="https://picsum.photos/id/64/200/200" alt="Profile" className="w-full h-full object-cover" />
                      </div>
                      <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                         <Camera className="text-white" size={32} />
                      </div>
                      <button className="absolute bottom-1 right-1 bg-primary text-gray-900 p-2 rounded-full shadow-md hover:scale-105 transition-transform">
                        <Edit2 size={16} />
                      </button>
                    </div>
                    
                    <div className="flex-1 text-center md:text-left">
                       <div className="flex flex-col md:flex-row justify-between items-center mb-2">
                         <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Mehmet Yılmaz</h2>
                         <span className="px-3 py-1 rounded-full bg-primary/20 text-gray-900 text-xs font-bold uppercase tracking-wider mt-2 md:mt-0">Yönetici</span>
                       </div>
                       <p className="text-gray-500 mb-4 max-w-lg">Mandra Süt Takip Sistemi'nde ana yönetici hesabı. Tüm modüllere tam erişim yetkisi bulunmaktadır.</p>
                       
                       <div className="flex flex-wrap justify-center md:justify-start gap-3">
                          <div className="flex items-center gap-1 text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg">
                             <MapPin size={16} /> Balıkesir, Türkiye
                          </div>
                          <div className="flex items-center gap-1 text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg">
                             <Calendar size={16} /> Katılım: Ocak 2023
                          </div>
                       </div>
                    </div>
                  </div>
                </section>

                {/* Personal Info Form */}
                <section className="bg-white dark:bg-bg-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 md:p-8">
                   <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">Kişisel Bilgiler</h3>
                      <button className="text-primary hover:text-green-600 text-sm font-bold flex items-center gap-1">
                        <Edit2 size={16} /> Düzenle
                      </button>
                   </div>
                   
                   <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input label="Ad" defaultValue="Mehmet" icon={<User size={18} />} />
                      <Input label="Soyad" defaultValue="Yılmaz" />
                      
                      <div className="relative">
                        <Input 
                          label="E-posta Adresi" 
                          defaultValue="mehmet.yilmaz@mandrasut.com" 
                          icon={<Mail size={18} />} 
                          rightElement={<BadgeCheck size={18} className="text-primary" />}
                        />
                      </div>
                      
                      <Input label="Telefon" defaultValue="+90 555 123 45 67" icon={<Phone size={18} />} />
                      
                      <div className="md:col-span-2 flex flex-col gap-2">
                         <label className="text-sm font-semibold text-gray-900">Biyografi</label>
                         <textarea className="w-full p-4 bg-white dark:bg-bg-dark border border-input-border rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none h-24" defaultValue="Süt ürünleri yönetimi konusunda 10 yıllık deneyime sahip işletme mühendisi."></textarea>
                         <p className="text-xs text-right text-gray-400">Maksimum 300 karakter</p>
                      </div>
                   </form>
                </section>

                {/* Security Preview */}
                <section className="bg-white dark:bg-bg-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 md:p-8 opacity-80 hover:opacity-100 transition-opacity">
                   <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <Lock size={20} className="text-gray-400" /> Şifre ve Güvenlik
                      </h3>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <div className="flex flex-col gap-2">
                           <label className="text-sm font-semibold text-gray-500">Mevcut Şifre</label>
                           <input type="password" value="********" readOnly className="w-full px-4 py-3 bg-gray-50 rounded-lg text-gray-900 border border-transparent" />
                        </div>
                        <div className="flex flex-col gap-2">
                           <label className="text-sm font-semibold text-gray-500">Yeni Şifre</label>
                           <input type="password" placeholder="Yeni şifrenizi giriniz" className="w-full px-4 py-3 bg-white border border-input-border rounded-lg" />
                        </div>
                        <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-bold text-gray-900 hover:border-primary border border-transparent transition-colors">Şifreyi Güncelle</button>
                      </div>
                      
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-bold text-sm mb-3 text-gray-900">Güvenlik Önerileri</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                          <li className="flex items-center gap-2 text-green-600"><Check size={16} /> En az 8 karakter kullanın</li>
                          <li className="flex items-center gap-2"><div className="w-4 h-4 rounded-full border border-gray-300"></div> Bir büyük harf ve bir rakam ekleyin</li>
                          <li className="flex items-center gap-2"><div className="w-4 h-4 rounded-full border border-gray-300"></div> Özel karakter kullanımı (!@#$)</li>
                        </ul>
                      </div>
                   </div>
                </section>

                <div className="flex items-center justify-end gap-4 pt-4">
                   <Button variant="ghost" className="text-gray-500">Değişiklikleri İptal Et</Button>
                   <Button icon={<Save size={20} />}>Kaydet</Button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;

function Check({size}: {size: number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
}