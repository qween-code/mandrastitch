import React, { ReactNode } from 'react';

// --- UI Types ---
export interface LayoutProps {
  children: ReactNode;
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: ReactNode;
  rightElement?: ReactNode;
  containerClassName?: string;
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
  icon?: ReactNode;
  isLoading?: boolean;
}

export interface NavItem {
  label: string;
  icon: ReactNode;
  path: string;
  isActive?: boolean;
  isSystem?: boolean;
}

// --- Data & Service Types ---

export interface ServiceResponse<T> {
  data: T | null;
  error: { message: string; code?: string } | null;
  success: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'staff' | 'user';
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User) => void;
  logout: () => void;
}

// Cattle Types
export type CattleStatus = 'active' | 'dry' | 'sick' | 'calfing' | 'young';
export type CattleGender = 'female' | 'male';

export interface Cattle {
  id: string;
  tag_number: string; // Küpe No
  name?: string;
  breed: string; // Irk
  gender: CattleGender;
  birth_date: string;
  age_string?: string; // "4 Yıl 2 Ay" veya "15 Günlük"
  status: CattleStatus;
  weight?: number;
  group?: string; // Padok A-3, Revir vb.
  daily_milk_avg?: number; // Litre (İnekler için üretim)
  last_milk_change?: number; // Percentage
  image_url?: string;
  notes?: string;
  
  // Detaylı Bilgiler
  mother_id?: string;
  father_id?: string;
  lactation_day?: number;
  health_score?: number; // 0-100
  last_checkup_date?: string;
  milk_fat_rate?: number;
  milk_protein_rate?: number;
  bcs_score?: number; // Body Condition Score

  // Buzağı Özel Alanları
  calf_milk_target?: number; // Hedeflenen günlük süt tüketimi (Lt)
  calf_milk_actual?: number; // Gerçekleşen günlük süt tüketimi (Lt)
  calf_feed_amount?: number; // Başlangıç yemi (gr)
  calf_feed_target?: number; // Hedef yem (gr)
}

export interface MilkRecord {
  id: string;
  cattle_id: string;
  date: string;
  amount: number; // Liters
  note?: string;
}

export type HealthEventType = 'treatment' | 'vaccine' | 'checkup';
export type HealthEventStatus = 'completed' | 'planned' | 'active';

export interface HealthRecord {
  id: string;
  cattle_id: string;
  cattle_tag: string;
  cattle_name?: string;
  date: string;
  type: HealthEventType;
  title: string; // Mastitis Şüphesi, Brucella Aşısı vb.
  detail: string; // Antibiyotik başlandı, Doz 1/2 vb.
  status: HealthEventStatus;
  performer: string; // Dr. Ali Yılmaz
}

export interface InventoryItem {
  id: string;
  name: string;
  stock_level: number; // Percentage 0-100
  status: 'good' | 'medium' | 'critical';
}

// --- Sales Types ---
export interface Customer {
    id: string;
    name: string;
    type: 'factory' | 'individual' | 'market';
    phone: string;
    contact_person?: string;
}

export interface SaleRecord {
    id: string;
    date: string;
    customer_id: string;
    customer_name?: string; // Joined for display
    amount_liters: number;
    price_per_liter: number;
    total_price: number;
    status: 'paid' | 'pending';
    note?: string;
}