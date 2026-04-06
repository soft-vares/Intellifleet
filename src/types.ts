export type VehicleStatus = 'moving' | 'idle' | 'offline' | 'active' | 'inactive' | 'suspended';
export type DeviceStatus = 'Active' | 'Inactive';
export type ConnectionStatus = 'Online' | 'Offline';

export interface Device {
  id: string;
  deviceId: string;
  vehicle: string;
  status: DeviceStatus;
  connection: ConnectionStatus;
  lastUpdate?: string;
}

export interface Vehicle {
  id: string;
  plate: string;
  driver: string;
  status: VehicleStatus;
  speed: number;
  location: string;
  lastUpdate: string;
  lat: number;
  lng: number;
  model?: string;
  owner?: string;
  certificate?: string;
}

export type CertificateStatus = 'Active' | 'Suspended' | 'Expired';

export interface Certificate {
  id: string;
  certificateId: string;
  type: string;
  vehicle: string;
  issueDate: string;
  expiryDate: string;
  status: CertificateStatus;
}

export interface Report {
  id: string;
  name: string;
  type: 'Violations' | 'Positions' | 'Driver' | 'Summary';
  savedAt: string;
}

export interface FleetStats {
  utilization: number;
  safetyScore: number;
  distanceToday: number;
  activeAlerts: number;
}
