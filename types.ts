
export enum Screen {
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  DASHBOARD = 'DASHBOARD',
  CHALLAN_CHECK = 'CHALLAN_CHECK',
  SCAN_VEHICLE = 'SCAN_VEHICLE',
  TRAFFIC_RULES = 'TRAFFIC_RULES',
  MAP_OFFICES = 'MAP_OFFICES',
  CHATBOT = 'CHATBOT',
  PROFILE = 'PROFILE'
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  cnic: string;
}

export interface ChallanRecord {
  id: string;
  vehicleNumber: string;
  amount: number;
  date: string;
  violation: string;
  status: 'Paid' | 'Unpaid';
  location: string;
}

export interface TrafficRule {
  id: string;
  title: string;
  description: string;
  penalty: string;
  icon: string;
}

export interface TrafficOffice {
  id: string;
  name: string;
  lat: number;
  lng: number;
  address: string;
}
