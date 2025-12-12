
/**
 * SUPABASE CLIENT CONFIGURATION
 */

import { createClient } from '@supabase/supabase-js';
import { ServiceResponse, User, Cattle, HealthRecord, InventoryItem, MilkRecord, Customer, SaleRecord } from '../types';

const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_KEY = 'your-anon-key';

export const supabaseClient = createClient(SUPABASE_URL, SUPABASE_KEY);

export const supabaseApi = {
  auth: {
    signIn: async ({ email, password }: any): Promise<ServiceResponse<User>> => {
      const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (error) return { data: null, error: { message: error.message }, success: false };
      
      const appUser: User = {
        id: data.user.id,
        email: data.user.email!,
        name: data.user.user_metadata?.name || 'Kullanıcı',
        role: data.user.user_metadata?.role || 'user',
        createdAt: data.user.created_at
      };
      return { data: appUser, error: null, success: true };
    },
    signOut: async () => {
      await supabaseClient.auth.signOut();
      return { data: true, error: null, success: true };
    }
  },
  
  cattle: {
    list: async (): Promise<ServiceResponse<Cattle[]>> => {
        const { data, error } = await supabaseClient.from('cattle').select('*');
        if (error) return { data: null, error: { message: error.message }, success: false };
        return { data: data as Cattle[], error: null, success: true };
    },
    get: async (id: string): Promise<ServiceResponse<Cattle>> => {
        const { data, error } = await supabaseClient.from('cattle').select('*').eq('id', id).single();
        if (error) return { data: null, error: { message: error.message }, success: false };
        return { data: data as Cattle, error: null, success: true };
    },
    getChildren: async (parentId: string): Promise<ServiceResponse<Cattle[]>> => {
        const { data, error } = await supabaseClient.from('cattle').select('*').or(`mother_id.eq.${parentId},father_id.eq.${parentId}`);
        if (error) return { data: null, error: { message: error.message }, success: false };
        return { data: data as Cattle[], error: null, success: true };
    },
    create: async (cattle: any): Promise<ServiceResponse<Cattle>> => {
        const { data, error } = await supabaseClient.from('cattle').insert(cattle).select().single();
        if (error) return { data: null, error: { message: error.message }, success: false };
        return { data: data as Cattle, error: null, success: true };
    },
    update: async (id: string, updates: any): Promise<ServiceResponse<Cattle>> => {
        const { data, error } = await supabaseClient.from('cattle').update(updates).eq('id', id).select().single();
        if (error) return { data: null, error: { message: error.message }, success: false };
        return { data: data as Cattle, error: null, success: true };
    },
    delete: async (id: string) => {
        const { error } = await supabaseClient.from('cattle').delete().eq('id', id);
        if (error) return { data: null, error: { message: error.message }, success: false };
        return { data: true, error: null, success: true };
    }
  },

  health: {
    list: async (): Promise<ServiceResponse<HealthRecord[]>> => {
      const { data, error } = await supabaseClient.from('health_records').select('*');
      if (error) return { data: null, error: { message: error.message }, success: false };
      return { data: data as HealthRecord[], error: null, success: true };
    },
    listByCattle: async (cattleId: string): Promise<ServiceResponse<HealthRecord[]>> => {
      const { data, error } = await supabaseClient.from('health_records').select('*').eq('cattle_id', cattleId);
      if (error) return { data: null, error: { message: error.message }, success: false };
      return { data: data as HealthRecord[], error: null, success: true };
    },
    create: async (record: any): Promise<ServiceResponse<HealthRecord>> => {
      const { data, error } = await supabaseClient.from('health_records').insert(record).select().single();
      if (error) return { data: null, error: { message: error.message }, success: false };
      return { data: data as HealthRecord, error: null, success: true };
    },
    inventory: async (): Promise<ServiceResponse<InventoryItem[]>> => {
      const { data, error } = await supabaseClient.from('inventory').select('*');
      if (error) return { data: null, error: { message: error.message }, success: false };
      return { data: data as InventoryItem[], error: null, success: true };
    }
  },

  milk: {
      create: async (record: any): Promise<ServiceResponse<MilkRecord>> => {
          const { data, error } = await supabaseClient.from('milk_records').insert(record).select().single();
          if (error) return { data: null, error: { message: error.message }, success: false };
          return { data: data as MilkRecord, error: null, success: true };
      },
      listByCattle: async (cattleId: string): Promise<ServiceResponse<MilkRecord[]>> => {
          const { data, error } = await supabaseClient.from('milk_records').select('*').eq('cattle_id', cattleId);
          if (error) return { data: null, error: { message: error.message }, success: false };
          return { data: data as MilkRecord[], error: null, success: true };
      },
      listAll: async (): Promise<ServiceResponse<MilkRecord[]>> => {
          const { data, error } = await supabaseClient.from('milk_records').select('*');
          if (error) return { data: null, error: { message: error.message }, success: false };
          return { data: data as MilkRecord[], error: null, success: true };
      }
  },

  sales: {
      listCustomers: async (): Promise<ServiceResponse<Customer[]>> => {
          const { data, error } = await supabaseClient.from('customers').select('*');
          if (error) return { data: null, error: { message: error.message }, success: false };
          return { data: data as Customer[], error: null, success: true };
      },
      listSales: async (): Promise<ServiceResponse<SaleRecord[]>> => {
          const { data, error } = await supabaseClient.from('sales').select('*');
          if (error) return { data: null, error: { message: error.message }, success: false };
          return { data: data as SaleRecord[], error: null, success: true };
      },
      createSale: async (sale: any): Promise<ServiceResponse<SaleRecord>> => {
          const { data, error } = await supabaseClient.from('sales').insert(sale).select().single();
          if (error) return { data: null, error: { message: error.message }, success: false };
          return { data: data as SaleRecord, error: null, success: true };
      }
  }
};
