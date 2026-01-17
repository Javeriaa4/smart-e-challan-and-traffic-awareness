
import React from 'react';
import { TrafficRule, ChallanRecord, TrafficOffice } from './types';

export const COLORS = {
  primary: '#01411C', // Pakistan Green
  secondary: '#FFFFFF',
  accent: '#FFD700', // Gold
  danger: '#EF4444',
  success: '#10B981',
};

export const MOCK_CHALLANS: ChallanRecord[] = [
  {
    id: 'CH-8821',
    vehicleNumber: 'LEA-24-1234',
    amount: 500,
    date: '2024-05-15',
    violation: 'Overspeeding',
    status: 'Unpaid',
    location: 'Mall Road, Lahore'
  },
  {
    id: 'CH-9012',
    vehicleNumber: 'LEA-24-1234',
    amount: 200,
    date: '2024-03-10',
    violation: 'No Seatbelt',
    status: 'Paid',
    location: 'Ferozepur Road, Lahore'
  },
  {
    id: 'CH-7732',
    vehicleNumber: 'ICT-8899',
    amount: 1000,
    date: '2024-05-20',
    violation: 'Signal Violation',
    status: 'Unpaid',
    location: 'Blue Area, Islamabad'
  }
];

export const TRAFFIC_RULES: TrafficRule[] = [
  {
    id: '1',
    title: 'Seat Belt Policy',
    description: 'All drivers and front-seat passengers must wear seat belts at all times while the vehicle is in motion.',
    penalty: 'PKR 200 - 500',
    icon: '🛡️'
  },
  {
    id: '2',
    title: 'Speed Limits',
    description: 'Observe specified speed limits: 40-60 km/h in residential areas, 80-100 km/h on main highways.',
    penalty: 'PKR 500 - 2000',
    icon: '⚡'
  },
  {
    id: '3',
    title: 'Helmet Mandatory',
    description: 'Motorcyclists and pillion riders must wear safety helmets approved by traffic authorities.',
    penalty: 'PKR 300',
    icon: '🪖'
  },
  {
    id: '4',
    title: 'Mobile Phone Usage',
    description: 'Strictly prohibited to use handheld mobile devices while driving.',
    penalty: 'PKR 500',
    icon: '📱'
  }
];

export const TRAFFIC_OFFICES: TrafficOffice[] = [
  { id: '1', name: 'DIG Traffic Office', lat: 31.5204, lng: 74.3587, address: 'Lahore, Punjab' },
  { id: '2', name: 'Traffic HQ Islamabad', lat: 33.6844, lng: 73.0479, address: 'Islamabad Capital Territory' },
  { id: '3', name: 'Karachi Traffic Police HQ', lat: 24.8607, lng: 67.0011, address: 'Garden, Karachi' },
];
