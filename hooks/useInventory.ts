'use client';

import { useState, useCallback } from 'react';

export interface Equipment {
  id: string;
  marca: string;
  modelo: string;
  serie: string;
  estado: 'Nuevo' | 'Usado' | 'Para reparar';
  usuario: string;
  nombreEquipo: string;
  articulo: string;
  localizacion: string;
}

const MOCK_INVENTORY: Equipment[] = [
  {
    id: '1',
    marca: 'MAC',
    modelo: 'Apple M2',
    serie: 'JCW7P81NX0',
    estado: 'Usado',
    usuario: 'Laura Guarino',
    nombreEquipo: 'lguarino-mb',
    articulo: 'Ninguno',
    localizacion: 'CAF',
  },
  {
    id: '2',
    marca: 'MAC',
    modelo: 'Apple M1',
    serie: 'MM7213L2P',
    estado: 'Usado',
    usuario: 'Brenda Campusano',
    nombreEquipo: 'bcampusano-pc',
    articulo: 'Ninguno',
    localizacion: 'CAF',
  },
  {
    id: '3',
    marca: 'LENOVO',
    modelo: 'L14',
    serie: 'PF33M48M',
    estado: 'Usado',
    usuario: 'Mariam Alarcón',
    nombreEquipo: 'malarcon-nb',
    articulo: 'Ninguno',
    localizacion: 'SI',
  },
  {
    id: '4',
    marca: 'HP',
    modelo: 'ProBook 450',
    serie: 'SN1234567',
    estado: 'Nuevo',
    usuario: 'Juan Pérez',
    nombreEquipo: 'jperez-hp',
    articulo: 'Ninguno',
    localizacion: 'CAF',
  },
  {
    id: '5',
    marca: 'LENOVO',
    modelo: 'ThinkPad X1',
    serie: 'PF43XW5FT',
    estado: 'Usado',
    usuario: 'Francisco Cortes',
    nombreEquipo: 'fcortes-nb',
    articulo: 'Ninguno',
    localizacion: 'CAF',
  },
];

export function useInventory() {
  const [equipment, setEquipment] = useState<Equipment[]>(MOCK_INVENTORY);

  const updateEquipment = useCallback((id: string, updates: Partial<Equipment>) => {
    setEquipment(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updates } : item))
    );
  }, []);

  const getEquipmentById = useCallback((id: string) => {
    return equipment.find(item => item.id === id);
  }, [equipment]);

  const searchEquipment = useCallback((query: string) => {
    if (!query.trim()) return equipment;
    const lower = query.toLowerCase();
    return equipment.filter(item =>
      item.marca.toLowerCase().includes(lower) ||
      item.serie.toLowerCase().includes(lower) ||
      item.usuario.toLowerCase().includes(lower) ||
      item.nombreEquipo.toLowerCase().includes(lower)
    );
  }, [equipment]);

  return {
    equipment,
    updateEquipment,
    getEquipmentById,
    searchEquipment,
  };
}
