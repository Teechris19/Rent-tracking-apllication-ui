
export enum PropertyType {
  Apartment = 'Flat/Apartment',
  House = 'Duplex/House',
  SelfContain = 'Self-contain',
  Shop = 'Shop/Office',
}

export enum RentFrequency {
  Monthly = 'Monthly',
  Yearly = 'Yearly',
}

export enum PropertyStatus {
  Vacant = 'Vacant',
  Occupied = 'Occupied',
  Maintenance = 'Maintenance',
}

export interface Property {
  id: string;
  name: string; // e.g., "Flat 4, Lekki Phase 1"
  type: PropertyType;
  rentAmount: number;
  frequency: RentFrequency;
  status: PropertyStatus;
  tenantId?: string; // Links to a tenant if occupied
  address: string;
  image?: string; // Optional property image URL or base64
}

export interface Tenant {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  propertyId: string;
  moveInDate: string;
  rentDueDate: string; // The next upcoming due date
  cautionFee: number;
  balance: number; // Positive means they owe, negative means credit
}

export enum PaymentMethod {
  Cash = 'Cash',
  Transfer = 'Bank Transfer',
  POS = 'POS',
}

export interface Payment {
  id: string;
  tenantId: string;
  propertyId: string;
  amount: number;
  date: string;
  method: PaymentMethod;
  note?: string;
}

export enum MaintenanceStatus {
  Pending = 'Pending',
  InProgress = 'In Progress',
  Resolved = 'Resolved',
}

export interface MaintenanceRequest {
  id: string;
  tenantId: string;
  propertyId: string;
  description: string;
  dateSubmitted: string;
  status: MaintenanceStatus;
  image?: string; // Placeholder for image URL
}

export interface Stats {
  totalProperties: number;
  occupied: number;
  vacant: number;
  totalExpectedRent: number;
  totalCollectedRent: number;
  outstandingBalance: number;
}
