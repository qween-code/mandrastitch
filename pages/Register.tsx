import React from 'react';
import { Mail, Lock, User, Eye, EyeOff, Droplet, Check, ArrowRight } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen w-full bg-bg-light dark:bg-bg-dark overflow-hidden">
      
      {/* Left Side - Visual (Desktop) */}
      <div className="hidden lg:flex w-1/2 relative bg-bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-80" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1545464522-e424213cb556?q=80&w=1974&auto=format&fit=crop")' }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/50 to-transparent"></div>
        
        <div className="relative z-10 p-16 flex flex-col justify-end h-full text-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-bg-dark shadow-lg">
              <Droplet size={28} fill="currentColor" />
            </div>
            <h2 className="text-2xl font-bold">Mandra</h2>
          </div>
          <h1 className="text-5xl font-extrabold leading-tight mb-6">Sütün Yolculuğunu<br/>Tek Platformda Yönetin.</h1>
          <p className="text-lg text-gray-300 max-w-md leading-relaxed">
            Süt verimliliğini artırın, hayvan sağlığını takip edin ve üretim süreçlerinizi modern teknolojilerle optimize edin.
          </p>
          
          <div className="mt-10 flex items-center gap-4">
             <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-bg-dark bg-gray-300 overflow-hidden">
                     <img src={`https://picsum.photos/100?random=${i}`} alt="User" className="w-full h-full object-cover" />
                  </div>
                ))}
             </div>
             <div className="text-sm font-medium">
               <span className="text-primary font-bold">5000+</span> Çiftçi bize güveniyor
             </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center bg-bg-light dark:bg-bg-dark overflow-y-auto h-full relative">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none text-primary">
          <Droplet size={300} fill="currentColor" />
        </div>

        <div className="w-full max-w-xl mx-auto px-6 py-12 lg:px-12 z-10">
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-3">Mandra'ya Katılın</h2>
            <p className="text-gray-500 text-lg">Süt üretim süreçlerinizi verimli yönetmek için hemen başlayın.</p>
          </div>

          <form className="flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row gap-5">
              <Input 
                label="Ad" 
                placeholder="Örn: Ahmet" 
                containerClassName="flex-1"
                icon={<User size={20} />}
              />
              <Input 
                label="Soyad" 
                placeholder="Örn: Yılmaz" 
                containerClassName="flex-1"
                icon={<User size={20} />}
              />
            </div>

            <Input 
              label="E-posta" 
              placeholder="ahmet@ornek.com" 
              type="email"
              icon={<Mail size={20} />}
            />

            <Input 
              label="Şifre" 
              type="password"
              placeholder="••••••••" 
              icon={<Lock size={20} />}
              rightElement={<EyeOff size={20} className="cursor-pointer hover:text-primary" />}
            />

            <Input 
              label="Şifre Tekrarı" 
              type="password"
              placeholder="••••••••" 
              icon={<Lock size={20} />}
            />

            <div className="flex items-start gap-3 mt-1 pl-1">
              <div className="relative flex items-center pt-0.5">
                <input id="terms" type="checkbox" className="peer h-5 w-5 cursor-pointer rounded border-gray-300 text-primary focus:ring-primary" />
              </div>
              <label htmlFor="terms" className="text-sm text-gray-500 leading-snug cursor-pointer select-none">
                <a href="#" className="font-bold text-gray-900 hover:underline">Kullanım Şartları</a>'nı ve <a href="#" className="font-bold text-gray-900 hover:underline">Gizlilik Politikası</a>'nı okudum ve kabul ediyorum.
              </label>
            </div>

            <Button className="mt-4" icon={<ArrowRight size={24} />}>
              Hesap Oluştur
            </Button>
          </form>

          <div className="relative my-8 text-center">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
            <div className="relative bg-bg-light dark:bg-bg-dark px-4 text-sm font-medium text-gray-500">ya da</div>
          </div>

          <Button variant="outline" className="w-full gap-3 font-bold">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            Google ile devam et
          </Button>

          <p className="mt-8 text-center text-sm font-medium text-gray-500">
            Zaten hesabınız var mı? 
            <button onClick={() => navigate('/login')} className="font-bold text-primary hover:underline ml-1">Giriş Yap</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
