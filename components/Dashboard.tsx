
import React, { useState } from 'react';
import { CURRENCY } from '../constants';
import { Stats, Property, Tenant, MaintenanceRequest } from '../types';
import { Wallet, Home, Users, AlertCircle, TrendingUp, ArrowRight, Calendar, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface DashboardProps {
  stats: Stats;
  properties: Property[];
  tenants: Tenant[];
  maintenance: MaintenanceRequest[];
  onNavigate: (view: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, properties, tenants, maintenance, onNavigate }) => {
  const [remindersSent, setRemindersSent] = useState<Record<string, boolean>>({});

  // Mock Data for "Rent Kenja" style chart
  const chartData = [
    { name: 'May', projected: 2000000, actual: 1800000 },
    { name: 'Jun', projected: 2200000, actual: 1600000 },
    { name: 'Jul', projected: 1500000, actual: 1500000 },
    { name: 'Aug', projected: 2800000, actual: 2100000 },
    { name: 'Sep', projected: 2000000, actual: 1200000 },
    { name: 'Oct', projected: 2500000, actual: 2500000 },
  ];

  const overdueTenants = tenants.filter(t => t.balance > 0);
  const vacantProperties = properties.filter(p => p.status === 'Vacant');

  const getDaysOverdue = (dateStr: string) => {
    const due = new Date(dateStr);
    const today = new Date();
    const diffTime = today.getTime() - due.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays > 0) return `${diffDays} Days Late`;
    return `Due in ${Math.abs(diffDays)} days`;
  };

  const handleSendReminder = (tenantId: string) => {
    setRemindersSent(prev => ({ ...prev, [tenantId]: true }));
    // In a real app, this would trigger an API call
  };

  const StatCard = ({ title, value, icon: Icon, trend, subLabel, isMoney = false, hasProgress = false }: any) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col justify-between h-full">
        <div className="flex justify-between items-start mb-4">
            <p className="text-sm font-bold text-gray-600 dark:text-gray-300">{title}</p>
            <Icon size={20} className="text-gray-400 dark:text-gray-500" />
        </div>
        <div>
            <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-2">
                {isMoney ? CURRENCY : ''}{isMoney ? (value / 1000000).toFixed(1) + 'M' : value}
            </h3>
            
            {hasProgress ? (
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-1.5 mb-2">
                    <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '65%' }}></div>
                </div>
            ) : null}

            <div className="flex items-center gap-2">
                {trend && (
                     <span className={`text-xs font-bold ${trend.includes('+') ? 'text-green-700 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        {trend.includes('+') ? '↗' : '↘'} {trend}
                     </span>
                )}
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{subLabel}</span>
            </div>
        </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Welcome back, Theresa!</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 font-medium">Here's what's happening with your properties today.</p>
        </div>
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 text-gray-700 dark:text-gray-200 shadow-sm font-medium">
            <Calendar size={18} />
            <span className="text-sm">{new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}</span>
        </div>
      </div>

      {/* Row 1: Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard 
            title="Total Properties" 
            value={stats.totalProperties} 
            icon={Home} 
            trend="+1 this month"
          />
          <StatCard 
            title="Occupancy Rate" 
            value={`${Math.round((stats.occupied / stats.totalProperties) * 100)}%`}
            icon={Users} 
            trend="+5% from last month"
          />
           <StatCard 
            title="Expected Rent" 
            value={stats.totalExpectedRent} 
            isMoney 
            icon={Wallet}
            subLabel="Current Period"
          />
           <StatCard 
            title="Collected Rent" 
            value={stats.totalCollectedRent} 
            isMoney 
            icon={Wallet}
            hasProgress
            trend="65% collected"
            subLabel={`₦${(stats.totalCollectedRent/1000000).toFixed(1)}M / ₦${(stats.totalExpectedRent/1000000).toFixed(1)}M`}
          />
           <StatCard 
            title="Outstanding Balance" 
            value={stats.outstandingBalance} 
            isMoney 
            icon={Wallet}
            trend="-2% from last month"
          />
      </div>

      {/* Row 2: Chart & Vacant Properties */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart Section */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Revenue Performance</h3>
                <span className="text-xs bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-md text-gray-700 dark:text-gray-300 font-bold cursor-pointer">6 Months</span>
             </div>
             <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} barGap={8}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" strokeOpacity={0.5} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontSize: 12, dy: 10}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontSize: 12}} tickFormatter={(val) => `${val/1000000}M`} />
                        <Tooltip 
                             cursor={{fill: 'rgba(34,197,94,0.1)'}}
                             contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', backgroundColor: '#fff', color: '#111' }}
                        />
                        <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                        <Bar dataKey="projected" name="Projected" fill="#d1d5db" radius={[4, 4, 0, 0]} barSize={40} />
                        <Bar dataKey="actual" name="Actual" fill="#16a34a" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                </ResponsiveContainer>
             </div>
          </div>

          {/* Vacant Properties Section */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col">
             <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Vacant Properties</h3>
             <div className="flex-1 space-y-4">
                {vacantProperties.length > 0 ? vacantProperties.slice(0, 3).map(p => (
                    <div key={p.id} className="flex gap-4 items-start group">
                        <img 
                            src={p.image || `https://picsum.photos/seed/${p.id}/200/200`}
                            alt="Property" 
                            className="w-16 h-16 rounded-lg object-cover bg-gray-100 dark:bg-gray-700 border border-gray-100 dark:border-gray-600" 
                        />
                        <div>
                            <h4 className="text-sm font-bold text-gray-900 dark:text-white">{p.name}</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">{p.name.split(',')[0]}</p>
                            <button onClick={() => onNavigate('properties')} className="text-xs text-green-700 dark:text-green-400 font-bold mt-2 flex items-center gap-1 hover:underline">
                                List Property <ArrowRight size={12} />
                            </button>
                        </div>
                    </div>
                )) : (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                        <p>No vacant properties</p>
                    </div>
                )}
             </div>
             <button 
                onClick={() => onNavigate('properties')}
                className="w-full mt-6 py-3 border border-gray-200 dark:border-gray-600 rounded-lg text-sm font-bold text-green-700 dark:text-green-400 hover:bg-green-50 dark:hover:bg-gray-700 transition-colors"
             >
                View all properties
             </button>
          </div>
      </div>

      {/* Row 3: Overdue Payments */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
         <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center gap-3">
             <AlertTriangle className="text-red-600" size={24} />
             <h3 className="text-lg font-bold text-gray-900 dark:text-white">Overdue Payments</h3>
         </div>
         
         <div className="overflow-x-auto">
             <table className="w-full">
                 <thead className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                     <tr>
                         <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider">Tenant</th>
                         <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider">Property</th>
                         <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider">Amount</th>
                         <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                         <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                     </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                     {overdueTenants.length > 0 ? overdueTenants.map(tenant => {
                         const property = properties.find(p => p.id === tenant.propertyId);
                         return (
                             <tr key={tenant.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/30">
                                 <td className="px-6 py-4 whitespace-nowrap">
                                     <div className="flex items-center gap-3">
                                         <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-sm">
                                             {tenant.fullName.split(' ').map(n => n[0]).join('')}
                                         </div>
                                         <div>
                                             <p className="text-sm font-bold text-gray-900 dark:text-white">{tenant.fullName}</p>
                                             <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{tenant.phone}</p>
                                         </div>
                                     </div>
                                 </td>
                                 <td className="px-6 py-4 whitespace-nowrap">
                                     <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">{property?.address}</p>
                                 </td>
                                 <td className="px-6 py-4 whitespace-nowrap">
                                     <p className="text-sm font-bold text-gray-900 dark:text-white">{CURRENCY}{tenant.balance.toLocaleString()}</p>
                                 </td>
                                 <td className="px-6 py-4 whitespace-nowrap">
                                     <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400">
                                         <div className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1"></div>
                                         {getDaysOverdue(tenant.rentDueDate)}
                                     </span>
                                 </td>
                                 <td className="px-6 py-4 whitespace-nowrap text-right">
                                     <button 
                                        onClick={() => handleSendReminder(tenant.id)}
                                        disabled={remindersSent[tenant.id]}
                                        className={`text-xs px-4 py-2 rounded-md font-bold transition-all ${
                                            remindersSent[tenant.id] 
                                                ? 'bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-400 cursor-default' 
                                                : 'bg-green-600 text-white hover:bg-green-700 shadow-sm shadow-green-200 dark:shadow-none'
                                        }`}
                                     >
                                        {remindersSent[tenant.id] ? 'Reminder Sent' : 'Send Reminder'}
                                     </button>
                                 </td>
                             </tr>
                         );
                     }) : (
                        <tr>
                            <td colSpan={5} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                                <p>No overdue payments at this time.</p>
                            </td>
                        </tr>
                     )}
                 </tbody>
             </table>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
