/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { SEED_JOBS, SEED_INVENTORY, SEED_ANALYTICS, SEED_USERS } from '../data/seed';

interface Job {
  id: string;
  client: string;
  type: string;
  specs: string;
  status: string;
  assigned: string;
  created: string;
  due: string;
  progress: number;
}

interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  unit: string;
  threshold: number;
  status: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface PrintVerseState {
  jobs: Job[];
  inventory: InventoryItem[];
  analytics: typeof SEED_ANALYTICS;
  users: User[];
  
  addJob: (job: Job) => void;
  updateJobStatus: (id: string, status: string, progress: number) => void;
  updateInventory: (id: string, amount: number) => void;
  addUser: (user: User) => void;
}

export const usePrintVerseStore = create<PrintVerseState>()(
  persist(
    (set) => ({
      jobs: SEED_JOBS,
      inventory: SEED_INVENTORY,
      analytics: SEED_ANALYTICS,
      users: SEED_USERS.map(({ id, name, email, role }) => ({ id, name, email, role })),

      addJob: (job) => set((state) => ({ jobs: [job, ...state.jobs] })),
      
      updateJobStatus: (id, status, progress) => set((state) => ({
        jobs: state.jobs.map((job) => 
          job.id === id ? { ...job, status, progress } : job
        )
      })),

      updateInventory: (id, amount) => set((state) => ({
        inventory: state.inventory.map((item) => {
          if (item.id === id) {
            const newStock = item.stock + amount;
            let status = "IN STOCK";
            if (newStock <= 0) status = "OUT OF STOCK";
            else if (newStock <= item.threshold) status = "LOW STOCK";
            return { ...item, stock: newStock, status };
          }
          return item;
        })
      })),

      addUser: (user) => set((state) => ({ users: [...state.users, user] })),
    }),
    {
      name: 'printverse-storage',
    }
  )
);
