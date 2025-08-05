
import axios from 'axios';
import type { Grocery } from '../type/index';

const API_URL = 'http://localhost:3001/groceries';

export const fetchGroceries = async (): Promise<Grocery[]> => {
  const res = await axios.get(API_URL);
  return res.data.map((item:any) => ({
    ...item,
    id: String(item.id),
  }));
};

export const getNextId = async (): Promise<string> => {
  const res = await axios.get<Grocery[]>(API_URL);
  const groceries = res.data;
  const maxId = groceries.length > 0
    ? Math.max(...groceries.map(g => parseInt(g.id)))
    : 0;
  return (maxId + 1).toString(); 
};


export const addGrocery = async (data: Omit<Grocery, 'id'>): Promise<Grocery> => {
  const nextId = await getNextId();
  const newGrocery = { id: nextId, ...data };
  const res = await axios.post(API_URL, newGrocery);
  return res.data;
};

 


export const updateGrocery = async (id: string, data: Grocery): Promise<Grocery> => {
  const response = await axios.put(`${API_URL}/${id}`, data);
  return response.data;
};

export const deleteGrocery = async (id: string) => {
  await axios.delete(`${API_URL}/${id}`);
};

export const fetchGroceryById = async (id: string): Promise<Grocery> => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};
