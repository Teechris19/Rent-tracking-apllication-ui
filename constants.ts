import { Property, PropertyType, RentFrequency, PropertyStatus, Tenant, Payment, MaintenanceRequest, MaintenanceStatus, PaymentMethod } from './types';

export const CURRENCY = '₦';

export const MOCK_PROPERTIES: Property[] = [
  {
    id: 'p1',
    name: 'Block A, Flat 3',
    address: '14 Ademola Street, Ikeja, Lagos',
    type: PropertyType.Apartment,
    rentAmount: 1500000,
    frequency: RentFrequency.Yearly,
    status: PropertyStatus.Occupied,
    tenantId: 't1'
  },
  {
    id: 'p2',
    name: 'Shop 12 - Garki Plaza',
    address: 'Garki 2, Abuja',
    type: PropertyType.Shop,
    rentAmount: 250000,
    frequency: RentFrequency.Monthly,
    status: PropertyStatus.Occupied,
    tenantId: 't2'
  },
  {
    id: 'p3',
    name: 'Self-contain Unit 4',
    address: 'Yaba, Lagos',
    type: PropertyType.SelfContain,
    rentAmount: 600000,
    frequency: RentFrequency.Yearly,
    status: PropertyStatus.Vacant,
  },
  {
    id: 'p4',
    name: '4 Bedroom Duplex',
    address: 'Lekki Phase 1',
    type: PropertyType.House,
    rentAmount: 4500000,
    frequency: RentFrequency.Yearly,
    status: PropertyStatus.Maintenance,
  }
];

export const MOCK_TENANTS: Tenant[] = [
  {
    id: 't1',
    fullName: 'Chinedu Okeke',
    phone: '08012345678',
    email: 'chinedu@example.com',
    propertyId: 'p1',
    moveInDate: '2023-01-15',
    rentDueDate: '2024-01-15',
    cautionFee: 150000,
    balance: 0
  },
  {
    id: 't2',
    fullName: 'Amina Bello',
    phone: '09098765432',
    email: 'amina.b@example.com',
    propertyId: 'p2',
    moveInDate: '2023-06-01',
    rentDueDate: '2023-11-01', // Late!
    cautionFee: 50000,
    balance: 250000
  }
];

export const MOCK_PAYMENTS: Payment[] = [
  {
    id: 'pay1',
    tenantId: 't1',
    propertyId: 'p1',
    amount: 1500000,
    date: '2023-01-14',
    method: PaymentMethod.Transfer,
    note: 'Annual Rent 2023'
  },
  {
    id: 'pay2',
    tenantId: 't2',
    propertyId: 'p2',
    amount: 250000,
    date: '2023-06-01',
    method: PaymentMethod.Cash,
    note: 'June Rent'
  },
  {
    id: 'pay3',
    tenantId: 't2',
    propertyId: 'p2',
    amount: 250000,
    date: '2023-07-01',
    method: PaymentMethod.Transfer,
    note: 'July Rent'
  },
  {
    id: 'pay4',
    tenantId: 't2',
    propertyId: 'p2',
    amount: 250000,
    date: '2023-08-05',
    method: PaymentMethod.Transfer,
    note: 'August Rent'
  },
    {
    id: 'pay5',
    tenantId: 't2',
    propertyId: 'p2',
    amount: 250000,
    date: '2023-09-02',
    method: PaymentMethod.POS,
    note: 'September Rent'
  }
];

export const MOCK_MAINTENANCE: MaintenanceRequest[] = [
  {
    id: 'm1',
    tenantId: 't1',
    propertyId: 'p1',
    description: 'The kitchen sink is leaking heavily.',
    dateSubmitted: '2023-10-10',
    status: MaintenanceStatus.Pending
  },
  {
    id: 'm2',
    tenantId: 't2',
    propertyId: 'p2',
    description: 'Air conditioner needs servicing.',
    dateSubmitted: '2023-09-15',
    status: MaintenanceStatus.Resolved
  }
];
