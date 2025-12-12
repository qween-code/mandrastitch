import React from 'react';
import { Mail, Droplet, ArrowRight, ArrowLeft, Info, Lock } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark flex flex-col">
      {/* Header */}
      <header className="w-full bg-white dark:bg-bg-dark border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50">
        <div className="px-4 sm:px-10 py-3 flex items-center justify-between mx-auto max-w-7xl">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="text-primary"><Droplet size={28} fill="currentColor" /></div>
            <h2 className="text-xl font-bold tracking-tight">Mandra</h2>
          </div>
          <button onClick={() => navigate('/login')} className="hidden sm:flex items-center justify-center rounded-lg h-10 px-6 bg-gray-100 hover:bg-gray-200 text-sm font-bold transition-colors">
            Giriş Yap
          </button>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#6f8961 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

        <div className="w-full max-w-[520px] bg-white dark:bg-bg-dark rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col">
          {/* Stepper */}
          <div className="px-6 pt-6 pb-2">
            <div className="flex items-center justify-between w-full mb-2">
              <span className="text-xs font-bold text-primary uppercase tracking-wider">Adım 1/3</span>
              <span className="text-xs font-medium text-gray-400">Güvenlik Doğrulaması</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 rounded-full bg-primary"></div>
              <div className="flex-1 h-1.5 rounded-full bg-gray-200 dark:bg-gray-700"></div>
              <div className="flex-1 h-1.5 rounded-full bg-gray-200 dark:bg-gray-700"></div>
            </div>
            <div className="flex justify-between mt-2 text-xs font-medium text-gray-400">
              <span className="text-gray-900 dark:text-white">Talep</span>
              <span>Doğrulama</span>
              <span>Yeni Şifre</span>
            </div>
          </div>

          {/* Hero Image */}
          <div className="w-full h-48 bg-cover bg-center relative" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1559817522-834c898c460d?q=80&w=2069&auto=format&fit=crop")' }}>
            <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-bg-dark to-transparent"></div>
          </div>

          {/* Content */}
          <div className="px-6 sm:px-10 pb-10 -mt-12 relative z-10">
            <div className="bg-white dark:bg-bg-dark p-2 rounded-full w-16 h-16 flex items-center justify-center shadow-sm mb-4 border border-gray-100">
               <div className="text-primary"><Lock size={32} /></div>
            </div>

            <h1 className="text-3xl font-bold mb-3 text-gray-900 dark:text-white">Şifrenizi mi Unuttunuz?</h1>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Mandra hesabınıza bağlı e-posta adresini girin. Size şifrenizi güvenli bir şekilde sıfırlamanız için özel bir bağlantı göndereceğiz.
            </p>

            <form className="flex flex-col gap-5">
              <Input 
                label="E-posta Adresi"
                placeholder="ornek@mandra.com"
                type="email"
                icon={<Mail size={20} />}
              />
              
              <Button type="submit" className="mt-2" icon={<ArrowRight size={20} />}>
                Sıfırlama Bağlantısı Gönder
              </Button>
            </form>

            <div className="mt-6 text-center">
              <button onClick={() => navigate('/login')} className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-gray-900 transition-colors">
                <ArrowLeft size={16} /> Giriş ekranına dön
              </button>
            </div>
          </div>
        </div>

        {/* Notification Toast */}
        <div className="absolute bottom-6 right-6 max-w-sm w-full hidden sm:block">
          <div className="bg-white dark:bg-gray-800 border-l-4 border-primary p-4 rounded shadow-lg flex items-start gap-3">
            <Info className="text-primary shrink-0" size={20} />
            <div>
              <p className="text-xs font-bold text-gray-900 dark:text-white">Bilgilendirme</p>
              <p className="text-xs text-gray-500 mt-1">Spam klasörünü kontrol etmeyi unutmayın.</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-gray-400">
        © 2024 Mandra Süt Takip Sistemi. Tüm hakları saklıdır.
      </footer>
    </div>
  );
};

export default ForgotPassword;
