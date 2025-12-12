import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Droplet, ArrowRight, AlertCircle } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api'; // Changed from backend to api
import { useAuthStore } from '../stores/authStore';

const Login = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('turhanhamza@gmail.com');
  const [password, setPassword] = useState('admin123');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      // API call using the new abstraction layer
      const response = await api.auth.signIn({
        email,
        password
      });

      if (!response.success || !response.data) {
        throw new Error(response.error?.message || 'Giriş başarısız.');
      }

      login(response.data);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Giriş yapılırken bir hata oluştu.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-bg-light dark:bg-bg-dark overflow-hidden">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex w-1/2 relative bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=2074&auto=format&fit=crop")' }}>
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/90 via-transparent to-transparent"></div>
        
        {/* Floating Card */}
        <div className="absolute bottom-12 left-12 right-12">
          <div className="backdrop-blur-md bg-black/30 border border-white/10 p-8 rounded-2xl shadow-2xl text-white max-w-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/20 rounded-full text-primary">
                <Droplet size={24} fill="currentColor" />
              </div>
              <p className="font-bold text-lg tracking-wide uppercase text-primary">Doğallık & Teknoloji</p>
            </div>
            <blockquote className="text-xl font-medium leading-relaxed opacity-95">
              "Mandra Süt Takip Sistemi ile üretimden sofraya kadar her adımda kaliteyi güvence altına alıyoruz."
            </blockquote>
            <div className="mt-4 flex items-center gap-2 opacity-75">
              <div className="h-[1px] w-8 bg-white/50"></div>
              <span className="text-sm font-medium">Sürdürülebilir Üretim</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

        <div className="max-w-[500px] w-full z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-bg-dark shadow-[0_0_20px_rgba(91,236,19,0.3)]">
              <Droplet size={28} fill="currentColor" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-gray-900 dark:text-white leading-none">Mandra</h3>
              <p className="text-xs font-bold tracking-widest uppercase text-gray-400 mt-1">Süt Takip Sistemi</p>
            </div>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2">Tekrar Hoşgeldiniz</h1>
            <p className="text-gray-500">Sisteme erişmek için bilgilerinizi giriniz.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-center gap-3">
              <AlertCircle className="text-red-500 shrink-0" size={20} />
              <p className="text-sm text-red-700 font-medium">{error}</p>
            </div>
          )}

          <form className="flex flex-col gap-6" onSubmit={handleLogin}>
            <Input 
              label="E-posta Adresi" 
              placeholder="ornek@mandra.com" 
              type="email"
              icon={<Mail size={20} />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            
            <Input 
              label="Şifre" 
              placeholder="••••••••" 
              type={showPassword ? "text" : "password"}
              icon={<Lock size={20} />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              rightElement={
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="hover:text-primary transition-colors">
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              }
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary" />
                <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">Beni Hatırla</span>
              </label>
              <button type="button" onClick={() => navigate('/forgot-password')} className="text-sm font-bold text-gray-900 hover:text-primary hover:underline underline-offset-4">
                Şifremi Unuttum?
              </button>
            </div>

            <Button type="submit" fullWidth icon={!isLoading && <ArrowRight size={20} />} isLoading={isLoading}>
              Giriş Yap
            </Button>
          </form>

          <div className="mt-10 pt-6 border-t border-gray-100 text-center">
            <p className="text-gray-500">
              Hesabınız yok mu?{' '}
              <button onClick={() => navigate('/register')} className="font-bold text-gray-900 hover:text-primary transition-colors ml-1">
                Kayıt Olun
              </button>
            </p>
          </div>
        </div>

        <div className="absolute bottom-6 text-center lg:text-left w-full max-w-[500px]">
          <p className="text-xs text-gray-400 font-medium">© 2024 Mandra Süt Takip Sistemi v2.0</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
