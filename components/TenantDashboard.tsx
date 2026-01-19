
import React, { useState } from 'react';
import { Tenant, Property, Payment, MaintenanceRequest, MaintenanceStatus } from '../types';
import { CURRENCY } from '../constants';
import { 
  MapPin, Wallet, Calendar, Clock, CheckCircle, Wrench, 
  Send, Droplets, Download, Lock, ChevronDown, Zap, Hammer, AlertCircle, Home, History
} from 'lucide-react';

interface TenantDashboardProps {
  tenant: Tenant;
  property?: Property;
  payments: Payment[];
  maintenanceRequests: MaintenanceRequest[];
  onAddMaintenance: (request: Omit<MaintenanceRequest, 'id' | 'dateSubmitted' | 'status'>) => void;
}

const TenantDashboard: React.FC<TenantDashboardProps> = ({ 
  tenant, 
  property, 
  payments, 
  maintenanceRequests,
  onAddMaintenance 
}) => {
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('medium');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !category) return;

    // Combine category/priority into description for MVP compatibility
    const fullDescription = `[${category.charAt(0).toUpperCase() + category.slice(1)} - ${priority.toUpperCase()}] ${description}`;
    
    onAddMaintenance({
      tenantId: tenant.id,
      propertyId: property?.id || '',
      description: fullDescription,
    });

    // Reset
    setDescription('');
    setCategory('');
    setPriority('medium');
  };

  const sortedPayments = [...payments].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 3);
  const sortedMaintenance = [...maintenanceRequests].sort((a, b) => new Date(b.dateSubmitted).getTime() - new Date(a.dateSubmitted).getTime()).slice(0, 2);

  const getMaintenanceIcon = (desc: string) => {
    const d = desc.toLowerCase();
    if (d.includes('water') || d.includes('plumb') || d.includes('leak') || d.includes('sink')) return <Droplets size={20} />;
    if (d.includes('electric') || d.includes('power') || d.includes('light')) return <Zap size={20} />;
    if (d.includes('wall') || d.includes('floor') || d.includes('struct')) return <Hammer size={20} />;
    return <Wrench size={20} />;
  };

  const nextDueDate = new Date(tenant.rentDueDate);
  const daysRemaining = Math.ceil((nextDueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="w-full max-w-6xl mx-auto animate-fade-in pb-10">
      
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-green-600 dark:text-green-400 mb-1">
            <Home size={24} />
            <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">Rent Kenja Portal</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
            Welcome back, {tenant.fullName.split(' ')[0]}
          </h1>
          <div className="flex items-center gap-2 pt-2 text-gray-600 dark:text-gray-400">
            <MapPin size={16} />
            <p className="text-sm font-medium">{property?.address || 'No Property Assigned'}</p>
          </div>
        </div>
        <div>
          <span className="inline-flex items-center rounded-full bg-green-100 dark:bg-green-900/30 px-3 py-1 text-xs font-bold text-green-700 dark:text-green-300 ring-1 ring-inset ring-green-600/20">
            Lease Active
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        
        {/* Outstanding Balance */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400">Outstanding Balance</h3>
            <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-full text-green-600 dark:text-green-400">
               <Wallet size={20} />
            </div>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{CURRENCY}{tenant.balance.toLocaleString()}</p>
            {tenant.balance === 0 ? (
                <p className="text-xs text-green-600 dark:text-green-400 mt-1 font-bold flex items-center gap-1">
                    <CheckCircle size={14} /> No payments due
                </p>
            ) : (
                <p className="text-xs text-red-600 dark:text-red-400 mt-1 font-bold flex items-center gap-1">
                    <AlertCircle size={14} /> Payment overdue
                </p>
            )}
          </div>
        </div>

        {/* Next Rent Due */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400">Next Rent Due</h3>
            <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-full text-green-600 dark:text-green-400">
               <Calendar size={20} />
            </div>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{new Date(tenant.rentDueDate).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric'})}</p>
            <p className={`text-xs mt-1 font-bold ${daysRemaining < 0 ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'}`}>
                {daysRemaining < 0 ? `${Math.abs(daysRemaining)} days overdue` : `${daysRemaining} days remaining`}
            </p>
          </div>
        </div>

        {/* Lease Ends */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400">Lease Ends</h3>
            <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-full text-orange-600 dark:text-orange-400">
               <History size={20} />
            </div>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">31 Dec 2025</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">Managed by {property?.name || 'Landlord'}</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Maintenance */}
        <div className="lg:col-span-2 space-y-6">
            
            {/* Request Form */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-6 border-b border-gray-100 dark:border-gray-700 pb-4">
                    <Wrench className="text-green-600 dark:text-green-400" size={24} />
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">Maintenance Request</h2>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                            <label className="text-gray-800 dark:text-gray-200 text-sm font-bold" htmlFor="category">Issue Category</label>
                            <div className="relative">
                                <select 
                                    id="category"
                                    required
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500/50 focus:border-green-500 h-11 px-4 appearance-none text-sm transition-all outline-none font-medium"
                                >
                                    <option value="" disabled>Select issue type</option>
                                    <option value="plumbing">Plumbing</option>
                                    <option value="electrical">Electrical</option>
                                    <option value="ac">Air Conditioning</option>
                                    <option value="structural">Structural / Walls</option>
                                    <option value="other">Other</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                                    <ChevronDown size={16} />
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-gray-800 dark:text-gray-200 text-sm font-bold" htmlFor="priority">Priority</label>
                            <div className="relative">
                                <select 
                                    id="priority"
                                    value={priority}
                                    onChange={(e) => setPriority(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500/50 focus:border-green-500 h-11 px-4 appearance-none text-sm transition-all outline-none font-medium"
                                >
                                    <option value="low">Low - When possible</option>
                                    <option value="medium">Medium - Affects comfort</option>
                                    <option value="high">High - Emergency</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                                    <ChevronDown size={16} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-gray-800 dark:text-gray-200 text-sm font-bold" htmlFor="description">Description</label>
                        <textarea 
                            id="description"
                            required
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Please describe the issue in detail..."
                            className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500/50 focus:border-green-500 min-h-[120px] p-4 text-sm resize-y outline-none font-medium placeholder-gray-500"
                        />
                    </div>

                    <div className="flex items-center justify-end pt-2">
                        <button 
                            type="submit"
                            className="flex items-center gap-2 justify-center rounded-lg bg-gray-900 dark:bg-white px-5 py-2.5 text-sm font-bold text-white dark:text-gray-900 shadow-sm hover:opacity-90 transition-all active:scale-[0.98]"
                        >
                            <span>Submit Request</span>
                            <Send size={16} />
                        </button>
                    </div>
                </form>
            </div>

            {/* Recent Requests */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">Recent Requests</h3>
                <div className="space-y-4">
                    {sortedMaintenance.length > 0 ? sortedMaintenance.map(req => (
                         <div key={req.id} className="flex items-start gap-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 border border-gray-100 dark:border-gray-700">
                            <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0 text-blue-600 dark:text-blue-400">
                                {getMaintenanceIcon(req.description)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start">
                                    <p className="text-sm font-bold text-gray-900 dark:text-white truncate pr-2">{req.description}</p>
                                    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-bold ring-1 ring-inset whitespace-nowrap
                                        ${req.status === MaintenanceStatus.Resolved 
                                            ? 'bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-900/30 dark:text-green-400' 
                                            : req.status === MaintenanceStatus.InProgress
                                            ? 'bg-yellow-50 text-yellow-800 ring-yellow-600/20 dark:bg-yellow-900/30 dark:text-yellow-500'
                                            : 'bg-gray-100 text-gray-600 ring-gray-500/20 dark:bg-gray-700 dark:text-gray-400'
                                        }`}
                                    >
                                        {req.status}
                                    </span>
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Reported on {new Date(req.dateSubmitted).toLocaleDateString()}</p>
                            </div>
                        </div>
                    )) : (
                        <div className="text-center py-6 text-gray-500 dark:text-gray-400 text-sm font-medium">No recent requests</div>
                    )}
                </div>
            </div>
        </div>

        {/* Right Column: Payment History */}
        <div className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm h-full flex flex-col">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">Payment History</h2>
                    <button className="text-xs font-bold text-green-600 dark:text-green-400 hover:text-green-700 transition-colors">View All</button>
                </div>

                <div className="space-y-6 relative flex-1">
                    {sortedPayments.map((payment, index) => (
                        <div key={payment.id} className={`relative pl-6 ${index !== sortedPayments.length - 1 ? 'border-l-2 border-gray-100 dark:border-gray-700 pb-2' : ''}`}>
                             <div className={`absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-white dark:border-gray-800 ${index === 0 ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`}></div>
                             <div className="flex flex-col gap-1">
                                <p className="text-sm font-bold text-gray-900 dark:text-white">{payment.note || 'Rent Payment'}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(payment.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric'})}</p>
                                <p className="text-sm font-medium text-gray-900 dark:text-gray-200 mt-1">{CURRENCY}{payment.amount.toLocaleString()}</p>
                                <span className="inline-flex w-fit items-center gap-1 rounded bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 text-[10px] font-bold text-green-700 dark:text-green-400 ring-1 ring-inset ring-green-600/20">
                                    Via {payment.method}
                                </span>
                             </div>
                        </div>
                    ))}
                    {sortedPayments.length === 0 && (
                        <div className="text-center text-gray-500 text-sm py-4">No payments recorded</div>
                    )}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
                    <button className="w-full flex items-center justify-center gap-2 rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-2.5 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        <Download size={18} />
                        Download Receipts
                    </button>
                </div>
            </div>
        </div>

      </div>
      
      <div className="mt-8 text-center sm:text-left pb-8">
        <p className="text-xs text-gray-400 dark:text-gray-500 flex items-center justify-center sm:justify-start gap-1 font-medium">
            <Lock size={12} />
            Your connection is secure. Need help? <a href="#" className="underline hover:text-green-600">Contact Support</a>.
        </p>
      </div>

    </div>
  );
};

export default TenantDashboard;
