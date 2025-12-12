/**
 * MOCK DATABASE & SERVICE
 * Improved Persistence Logic to prevent data loss during development updates.
 */

import { User, ServiceResponse, Cattle, HealthRecord, InventoryItem, MilkRecord, Customer, SaleRecord } from '../types';

// Initial Seed Data - This serves as the "Schema" and default data
const INITIAL_DATA = {
  users: [
    {
      id: 'usr_admin_001',
      email: 'turhanhamza@gmail.com',
      password: 'admin123', 
      name: 'Turhan Hamza',
      role: 'admin',
      created_at: '2024-01-01T00:00:00Z'
    }
  ],
  cattle: [
    {
      id: 'c_001',
      tag_number: 'TR-34-1024',
      name: 'Sarıkız',
      breed: 'Holstein',
      gender: 'female',
      birth_date: '2019-05-12',
      age_string: '4 Yıl 2 Ay',
      status: 'active',
      weight: 680,
      group: 'A Grubu',
      daily_milk_avg: 32.5,
      last_milk_change: 2.4,
      image_url: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?q=80&w=600',
      mother_id: 'TR-34-0089',
      father_id: 'US-55-Bullseye',
      lactation_day: 145,
      health_score: 92,
      last_checkup_date: '12 Haz',
      milk_fat_rate: 3.8,
      milk_protein_rate: 3.2,
      bcs_score: 3.5
    },
    {
      id: 'c_002',
      tag_number: 'TR-35-2099',
      name: 'Gülizar',
      breed: 'Jersey',
      gender: 'female',
      birth_date: '2020-03-10',
      age_string: '3 Yıl 5 Ay',
      status: 'active',
      weight: 450,
      group: 'A Grubu',
      daily_milk_avg: 24.0,
      last_milk_change: -1.2,
      image_url: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=600',
      lactation_day: 90,
      health_score: 96,
      milk_fat_rate: 5.2,
      milk_protein_rate: 3.9,
    },
    // Calves
    {
      id: 'clf_001',
      tag_number: 'TR-34-1025',
      name: 'Benekli',
      breed: 'Holstein',
      gender: 'female',
      birth_date: '2023-10-12',
      age_string: '15 Günlük',
      status: 'young',
      weight: 48,
      group: 'Padok A-3',
      image_url: 'https://images.unsplash.com/photo-1545464522-e424213cb556?q=80&w=600',
      calf_milk_target: 6.0,
      calf_milk_actual: 5.8,
      calf_feed_amount: 150,
      calf_feed_target: 200,
      health_score: 98,
      mother_id: 'c_001' // Linked to Sarıkız
    },
    {
      id: 'clf_002',
      tag_number: 'TR-34-1042',
      name: 'Efe',
      breed: 'Simental',
      gender: 'male',
      birth_date: '2023-09-29',
      age_string: '28 Günlük',
      status: 'sick', // Using sick for 'Hasta'
      weight: 65,
      group: 'Karantina 1',
      image_url: 'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?q=80&w=600',
      calf_milk_target: 6.0,
      calf_milk_actual: 3.2,
      calf_feed_amount: 50,
      calf_feed_target: 300,
      health_score: 45,
    },
  ],
  health_records: [
    {
      id: 'hr_001',
      cattle_id: 'c_001',
      cattle_tag: 'TR-34-1024',
      cattle_name: 'Sarıkız',
      date: '2024-02-15',
      type: 'treatment',
      title: 'Mastitis Şüphesi',
      detail: 'Antibiyotik Başlandı',
      status: 'active',
      performer: 'Dr. Ali Yılmaz'
    },
  ],
  milk_records: [
    { id: 'mr_1', cattle_id: 'c_001', date: '2024-02-20', amount: 32.5 },
    { id: 'mr_2', cattle_id: 'c_001', date: '2024-02-21', amount: 33.0 },
    { id: 'mr_3', cattle_id: 'c_001', date: '2024-02-22', amount: 31.8 },
    { id: 'mr_4', cattle_id: 'c_001', date: '2024-02-23', amount: 34.2 },
    { id: 'mr_5', cattle_id: 'c_001', date: '2024-02-24', amount: 32.1 },
    { id: 'mr_6', cattle_id: 'c_002', date: '2024-02-20', amount: 22.0 },
    { id: 'mr_7', cattle_id: 'c_002', date: '2024-02-21', amount: 23.5 },
    { id: 'mr_8', cattle_id: 'c_002', date: '2024-02-22', amount: 24.0 },
    { id: 'mr_9', cattle_id: 'c_002', date: '2024-02-23', amount: 23.8 },
    { id: 'mr_10', cattle_id: 'c_002', date: '2024-02-24', amount: 24.2 }
  ],
  inventory: [
    { id: 'inv_1', name: 'Amoksisilin', stock_level: 15, status: 'critical' },
    { id: 'inv_2', name: 'Vitamin B Komplex', stock_level: 68, status: 'good' },
    { id: 'inv_3', name: 'Brucella Aşısı', stock_level: 42, status: 'medium' }
  ],
  customers: [
      { id: 'cust_1', name: 'Sütaş Fabrika', type: 'factory', phone: '0212 555 10 20', contact_person: 'Ahmet Bey' },
      { id: 'cust_2', name: 'Yerel Mandıra A.Ş.', type: 'market', phone: '0232 444 30 40', contact_person: 'Mehmet Usta' }
  ],
  sales: [
      { id: 'sale_1', date: '2024-02-20', customer_id: 'cust_1', customer_name: 'Sütaş Fabrika', amount_liters: 500, price_per_liter: 18.5, total_price: 9250, status: 'paid' },
      { id: 'sale_2', date: '2024-02-21', customer_id: 'cust_1', customer_name: 'Sütaş Fabrika', amount_liters: 520, price_per_liter: 18.5, total_price: 9620, status: 'pending' },
      { id: 'sale_3', date: '2024-02-22', customer_id: 'cust_2', customer_name: 'Yerel Mandıra A.Ş.', amount_liters: 100, price_per_liter: 22.0, total_price: 2200, status: 'paid' }
  ]
};

// Mock Storage Helper with Smart Merging
const Storage = {
  get: () => {
    try {
      const stored = localStorage.getItem('mandra_mock_db');
      
      // If nothing stored, initialize with seed data
      if (!stored) {
          localStorage.setItem('mandra_mock_db', JSON.stringify(INITIAL_DATA));
          return INITIAL_DATA;
      }
      
      const parsed = JSON.parse(stored);
      
      // CRITICAL: Check if existing data is missing any tables (e.g. if code updated with new features)
      // and merge them in without deleting existing user data.
      let hasChanges = false;
      const keys = Object.keys(INITIAL_DATA) as Array<keyof typeof INITIAL_DATA>;
      
      keys.forEach(key => {
        if (!parsed[key]) {
          // If the collection is missing in storage, add it from seed
          parsed[key] = INITIAL_DATA[key];
          hasChanges = true;
        }
      });

      // Save back merged version if we added missing tables
      if (hasChanges) {
        localStorage.setItem('mandra_mock_db', JSON.stringify(parsed));
      }

      return parsed;
    } catch (e) {
      console.error('Mock DB parse error, resetting to initial', e);
      return INITIAL_DATA;
    }
  },
  save: (data: any) => {
    try {
      localStorage.setItem('mandra_mock_db', JSON.stringify(data));
    } catch (e) {
      console.error('Mock DB save error', e);
    }
  }
};

// Helper to simulate network latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- Mock Implementation ---
export const mockApi = {
  auth: {
    signIn: async ({ email, password }: any): Promise<ServiceResponse<User>> => {
      await delay(600); 
      const db = Storage.get();
      const user = db.users.find((u: any) => u.email === email && u.password === password);
      
      if (!user) {
        return { data: null, error: { message: 'Geçersiz e-posta veya şifre.' }, success: false };
      }
      const { password: _, ...cleanUser } = user;
      return { data: cleanUser as User, error: null, success: true };
    },
    signUp: async () => { await delay(600); return { data: null, error: { message: 'Kayıt sistemi kapalı.' }, success: false }; },
    signOut: async () => { await delay(200); return { data: true, error: null, success: true }; }
  },

  cattle: {
    list: async (): Promise<ServiceResponse<Cattle[]>> => {
      await delay(200);
      const db = Storage.get();
      return { data: db.cattle || [], error: null, success: true };
    },
    get: async (id: string): Promise<ServiceResponse<Cattle>> => {
      await delay(100);
      const db = Storage.get();
      const cattle = db.cattle.find((c: any) => c.id === id);
      if (!cattle) return { data: null, error: { message: 'Sığır bulunamadı' }, success: false };
      return { data: cattle, error: null, success: true };
    },
    getChildren: async (parentId: string): Promise<ServiceResponse<Cattle[]>> => {
        await delay(200);
        const db = Storage.get();
        // Check for mother_id or father_id match
        const children = db.cattle.filter((c: any) => c.mother_id === parentId || c.father_id === parentId);
        return { data: children, error: null, success: true };
    },
    create: async (cattle: Omit<Cattle, 'id'>): Promise<ServiceResponse<Cattle>> => {
      await delay(400);
      const db = Storage.get();
      
      const prefix = cattle.status === 'young' ? 'clf_' : 'c_';
      const newId = prefix + Math.random().toString(36).substr(2, 9);
      
      const newCattle = { 
          ...cattle, 
          id: newId,
          age_string: cattle.age_string || 'Yeni Kayıt'
      };
      
      if (!db.cattle) db.cattle = [];
      db.cattle.push(newCattle); 
      Storage.save(db); 
      
      return { data: newCattle, error: null, success: true };
    },
    update: async (id: string, updates: Partial<Cattle>): Promise<ServiceResponse<Cattle>> => {
      await delay(300);
      const db = Storage.get();
      const index = db.cattle.findIndex((c: any) => c.id === id);
      
      if (index === -1) return { data: null, error: { message: 'Bulunamadı' }, success: false };
      
      const updated = { ...db.cattle[index], ...updates };
      db.cattle[index] = updated; 
      Storage.save(db); 
      
      return { data: updated, error: null, success: true };
    },
    delete: async (id: string) => {
      await delay(300);
      const db = Storage.get();
      const initialLength = db.cattle.length;
      
      db.cattle = db.cattle.filter((c: any) => c.id !== id);
      
      if (db.cattle.length === initialLength) {
           return { data: false, error: { message: 'Silinecek kayıt bulunamadı' }, success: false };
      }
      
      Storage.save(db);
      return { data: true, error: null, success: true };
    }
  },

  health: {
    list: async (): Promise<ServiceResponse<HealthRecord[]>> => {
      await delay(300);
      const db = Storage.get();
      return { data: db.health_records || [], error: null, success: true };
    },
    listByCattle: async (cattleId: string): Promise<ServiceResponse<HealthRecord[]>> => {
        await delay(200);
        const db = Storage.get();
        const records = (db.health_records || []).filter((r: any) => r.cattle_id === cattleId);
        return { data: records, error: null, success: true };
    },
    create: async (record: Omit<HealthRecord, 'id'>): Promise<ServiceResponse<HealthRecord>> => {
        await delay(400);
        const db = Storage.get();
        const newRecord = { ...record, id: 'hr_' + Math.random().toString(36).substr(2, 9) };
        
        if (!db.health_records) db.health_records = [];
        db.health_records.push(newRecord);
        Storage.save(db);

        return { data: newRecord, error: null, success: true };
    },
    inventory: async (): Promise<ServiceResponse<InventoryItem[]>> => {
      await delay(200);
      const db = Storage.get();
      return { data: db.inventory || [], error: null, success: true };
    }
  },

  milk: {
      create: async (record: Omit<MilkRecord, 'id'>): Promise<ServiceResponse<MilkRecord>> => {
          await delay(300);
          const db = Storage.get();
          const newRecord = { ...record, id: 'mr_' + Math.random().toString(36).substr(2, 9) };
          
          if (!db.milk_records) db.milk_records = [];
          db.milk_records.push(newRecord);

          // Update the cows average milk stats roughly (mock logic)
          const cowIndex = db.cattle.findIndex((c: any) => c.id === record.cattle_id);
          if (cowIndex !== -1) {
              const prevAvg = db.cattle[cowIndex].daily_milk_avg || 0;
              db.cattle[cowIndex].daily_milk_avg = record.amount;
              // Calculate simple percentage change
              if (prevAvg > 0) {
                 const change = ((record.amount - prevAvg) / prevAvg) * 100;
                 db.cattle[cowIndex].last_milk_change = parseFloat(change.toFixed(1));
              }
          }

          Storage.save(db);
          return { data: newRecord, error: null, success: true };
      },
      listByCattle: async (cattleId: string): Promise<ServiceResponse<MilkRecord[]>> => {
          await delay(200);
          const db = Storage.get();
          // Sort by date ascending
          const records = (db.milk_records || [])
             .filter((r: any) => r.cattle_id === cattleId)
             .sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime());
          return { data: records, error: null, success: true };
      },
      listAll: async (): Promise<ServiceResponse<MilkRecord[]>> => {
        await delay(250);
        const db = Storage.get();
        return { data: db.milk_records || [], error: null, success: true };
      }
  },

  sales: {
      listCustomers: async (): Promise<ServiceResponse<Customer[]>> => {
          await delay(200);
          const db = Storage.get();
          return { data: db.customers || [], error: null, success: true };
      },
      listSales: async (): Promise<ServiceResponse<SaleRecord[]>> => {
          await delay(300);
          const db = Storage.get();
          return { data: db.sales || [], error: null, success: true };
      },
      createSale: async (sale: Omit<SaleRecord, 'id'>): Promise<ServiceResponse<SaleRecord>> => {
          await delay(400);
          const db = Storage.get();
          
          // Find Customer Name
          const cust = (db.customers || []).find((c: any) => c.id === sale.customer_id);
          
          const newSale = { 
              ...sale, 
              id: 'sale_' + Math.random().toString(36).substr(2, 9),
              customer_name: cust ? cust.name : 'Bilinmiyor'
          };
          
          if (!db.sales) db.sales = [];
          db.sales.push(newSale);
          Storage.save(db);
          
          return { data: newSale, error: null, success: true };
      }
  }
};