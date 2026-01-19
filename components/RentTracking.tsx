
import React, { useState } from 'react';
import { Tenant, Property, Payment, PaymentMethod } from '../types';
import { CURRENCY } from '../constants';
import { Search, Plus, Calendar, FileText, Check, ArrowLeft, Filter, Phone, MoreVertical } from 'lucide-react';

interface RentTrackingProps {
  tenants: Tenant[];
  properties: Property[];
  payments: Payment[];
  onAddPayment: (payment: Omit<Payment, 'id'>) => void;
}

const RentTracking: React.FC<RentTrackingProps> = ({ tenants, properties, payments, onAddPayment }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTenantId, setSelectedTenantId] = useState<string | null>(null);
  const [showPaymentForm, setShowPaymentForm] = useState(false);

  // Form State
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [method, setMethod] = useState<PaymentMethod>(PaymentMethod.Transfer);
  const [note, setNote] = useState('');

  const filteredTenants = tenants.filter(t => 
    t.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.phone.includes(searchTerm)
  );

  const selectedTenant = tenants.find(t => t.id === selectedTenantId);
  const tenantPayments = payments
    .filter(p => p.tenantId === selectedTenantId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTenant) return;

    onAddPayment({
      tenantId: selectedTenant.id,
      propertyId: selectedTenant.propertyId,
      amount: parseFloat(amount),
      date,
      method,
      note
    });

    // Reset
    setShowPaymentForm(false);
    setAmount('');
    setNote('');
  };

  const handleBackToList = () => {
    setSelectedTenantId(null);
    setShowPaymentForm(false);
  }

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col">
      <div className={`flex justify-between items-center mb-6 ${selectedTenantId ? 'hidden lg:flex' : 'flex'}`}>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Rent & Payments</h1>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
        {/* Tenant List */}
        <div className={`
            lg:col-span-1 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col transition-all duration-300
            ${selectedTenantId ? 'hidden lg:flex' : 'flex'}
        `}>
           <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="text" 
                  placeholder="Search tenant..." 
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-all dark:text-white text-gray-900 placeholder-gray-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
           </div>
           <div className="flex-1 overflow-y-auto custom-scrollbar">
             {filteredTenants.length > 0 ? filteredTenants.map(tenant => {
                const property = properties.find(p => p.id === tenant.propertyId);
                const isOverdue = tenant.balance > 0;
                return (
                  <div 
                    key={tenant.id}
                    onClick={() => setSelectedTenantId(tenant.id)}
                    className={`p-4 border-b border-gray-100 dark:border-gray-700 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-700
                        ${selectedTenantId === tenant.id ? 'bg-green-50 dark:bg-green-900/20 border-l-4 border-l-green-600' : 'border-l-4 border-l-transparent'}
                    `}
                  >
                    <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                             <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${isOverdue ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'}`}>
                                {tenant.fullName.charAt(0)}
                             </div>
                             <div>
                                <p className="font-bold text-gray-900 dark:text-gray-200">{tenant.fullName}</p>
                                <p className="text-xs text-gray-600 dark:text-gray-400 truncate w-32 md:w-40 font-medium">{property?.name}</p>
                             </div>
                        </div>
                        <div className="text-right">
                           <p className={`text-sm font-bold ${isOverdue ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                              {isOverdue ? `-${CURRENCY}${tenant.balance.toLocaleString()}` : 'Paid'}
                           </p>
                           <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">{tenant.rentDueDate}</p>
                        </div>
                    </div>
                  </div>
                );
             }) : (
                <div className="p-8 text-center text-gray-500">
                    <p>No tenants found.</p>
                </div>
             )}
           </div>
        </div>

        {/* Ledger Details */}
        <div className={`
            lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden relative
            ${selectedTenantId ? 'flex fixed inset-0 z-50 lg:static lg:z-auto m-0 lg:m-0 bg-white dark:bg-gray-900' : 'hidden lg:flex'}
        `}>
           {selectedTenant ? (
             <>
                {/* Mobile Header - Compact and Functional */}
                <div className="lg:hidden px-4 py-3 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center gap-3 shadow-sm z-10 shrink-0">
                    <button onClick={handleBackToList} className="p-2 -ml-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                        <ArrowLeft size={20} />
                    </button>
                    <div className="flex-1 min-w-0">
                       <h2 className="font-bold text-lg text-gray-900 dark:text-white truncate">{selectedTenant.fullName}</h2>
                       <p className="text-xs text-gray-500 dark:text-gray-400 truncate font-medium">{properties.find(p => p.id === selectedTenant.propertyId)?.address}</p>
                    </div>
                    <a href={`tel:${selectedTenant.phone}`} className="p-2 text-gray-500 dark:text-gray-400 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-600 rounded-full transition-colors">
                       <Phone size={18} />
                    </a>
                </div>

                {/* Content Area - Scrollable */}
                <div className="flex-1 overflow-y-auto custom-scrollbar bg-white dark:bg-gray-800">
                    
                    {/* Summary Section */}
                    <div className="p-4 md:p-6 border-b border-gray-200 dark:border-gray-700 flex flex-col gap-6">
                       <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                           <div className="w-full">
                              <div className="flex items-center justify-between">
                                  <h2 className="hidden md:block text-2xl font-bold text-gray-900 dark:text-white">{selectedTenant.fullName}</h2>
                                  {/* Mobile Status Badge */}
                                  <span className={`lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${selectedTenant.balance > 0 ? 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400'}`}>
                                      <span className={`w-1.5 h-1.5 rounded-full ${selectedTenant.balance > 0 ? 'bg-red-500' : 'bg-green-500'}`}></span>
                                      {selectedTenant.balance > 0 ? 'Overdue' : 'Active'}
                                  </span>
                              </div>
                              <p className="hidden md:flex text-gray-600 dark:text-gray-400 items-center gap-2 mt-1 font-medium">
                                  <span className="inline-block w-2 h-2 rounded-full bg-green-500"></span>
                                  {properties.find(p => p.id === selectedTenant.propertyId)?.name}
                              </p>
                              
                              <div className="grid grid-cols-2 gap-3 md:gap-4 mt-4 md:mt-6">
                                 <div className="bg-gray-50 dark:bg-gray-700/50 p-3 md:px-5 md:py-3 rounded-xl border border-gray-200 dark:border-gray-700">
                                    <p className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-bold">Balance Due</p>
                                    <p className={`text-lg md:text-xl font-extrabold mt-0.5 md:mt-1 ${selectedTenant.balance > 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                                        {CURRENCY}{selectedTenant.balance.toLocaleString()}
                                    </p>
                                 </div>
                                 <div className="bg-gray-50 dark:bg-gray-700/50 p-3 md:px-5 md:py-3 rounded-xl border border-gray-200 dark:border-gray-700">
                                    <p className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-bold">Next Due Date</p>
                                    <p className="text-lg md:text-xl font-extrabold text-gray-900 dark:text-white mt-0.5 md:mt-1">{selectedTenant.rentDueDate}</p>
                                 </div>
                              </div>
                           </div>
                           
                           <button 
                              onClick={() => setShowPaymentForm(true)}
                              className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition-colors shadow-lg shadow-green-200 dark:shadow-none w-full md:w-auto justify-center font-bold text-sm md:text-base shrink-0"
                           >
                              <Plus size={18} />
                              Record Payment
                           </button>
                       </div>
                    </div>

                    {/* Form Overlay - Slide up or expandable */}
                    {showPaymentForm && (
                      <div className="p-4 md:p-6 bg-green-50 dark:bg-green-900/20 border-b border-green-100 dark:border-green-900 animate-fade-in">
                         <div className="flex justify-between items-center mb-4">
                            <h3 className="text-sm font-bold text-green-900 dark:text-green-300 uppercase tracking-wide">Record New Payment</h3>
                            <button onClick={() => setShowPaymentForm(false)} className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-200">
                                 <ArrowLeft size={16} className="rotate-90" />
                            </button>
                         </div>
                         <form onSubmit={handleSubmitPayment} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                               <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Amount ({CURRENCY})</label>
                               <input type="number" required value={amount} onChange={e => setAmount(e.target.value)} className="w-full p-3 bg-white dark:bg-gray-800 border border-green-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 outline-none dark:text-white text-gray-900" placeholder="0.00" />
                            </div>
                            <div>
                               <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Date Paid</label>
                               <input type="date" required value={date} onChange={e => setDate(e.target.value)} className="w-full p-3 bg-white dark:bg-gray-800 border border-green-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 outline-none dark:text-white text-gray-900" />
                            </div>
                            <div>
                               <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Method</label>
                               <select value={method} onChange={e => setMethod(e.target.value as PaymentMethod)} className="w-full p-3 bg-white dark:bg-gray-800 border border-green-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 outline-none dark:text-white text-gray-900">
                                  {Object.values(PaymentMethod).map(m => (
                                    <option key={m} value={m}>{m}</option>
                                  ))}
                               </select>
                            </div>
                            <div>
                               <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Notes</label>
                               <input type="text" value={note} onChange={e => setNote(e.target.value)} placeholder="e.g. Partial payment" className="w-full p-3 bg-white dark:bg-gray-800 border border-green-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 outline-none dark:text-white text-gray-900" />
                            </div>
                            <div className="md:col-span-2 flex justify-end gap-3 mt-2">
                               <button type="button" onClick={() => setShowPaymentForm(false)} className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-bold">Cancel</button>
                               <button type="submit" className="px-6 py-2 bg-green-600 text-white text-sm font-bold rounded-lg hover:bg-green-700 shadow-md">Save</button>
                            </div>
                         </form>
                      </div>
                    )}

                    <div className="p-4 md:p-6 pb-24 md:pb-6">
                       <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase mb-4 flex items-center gap-2">
                         <FileText size={16} /> Payment History
                       </h3>
                       <div className="space-y-3 md:space-y-4">
                          {tenantPayments.length > 0 ? tenantPayments.map(payment => (
                             <div key={payment.id} className="flex items-center justify-between p-3 md:p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-md transition-all group">
                                <div className="flex items-center gap-3 md:gap-4">
                                   <div className="w-8 h-8 md:w-10 md:h-10 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center group-hover:bg-green-100 dark:group-hover:bg-green-900/40 transition-colors">
                                      <Check size={16} className="md:w-[18px] md:h-[18px]" />
                                   </div>
                                   <div>
                                      <p className="font-bold text-gray-900 dark:text-gray-200 text-base md:text-lg">{CURRENCY}{payment.amount.toLocaleString()}</p>
                                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 font-medium">{payment.note || 'Rent Payment'} • {payment.method}</p>
                                   </div>
                                </div>
                                <div className="text-right">
                                   <p className="text-xs md:text-sm font-medium text-gray-600 dark:text-gray-400">{new Date(payment.date).toLocaleDateString()}</p>
                                </div>
                             </div>
                          )) : (
                            <div className="flex flex-col items-center justify-center py-12 text-gray-400 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 border-dashed">
                               <Calendar size={48} className="mb-3 opacity-30" />
                               <p>No payment history recorded.</p>
                            </div>
                          )}
                       </div>
                    </div>
                </div>
             </>
           ) : (
             <div className="hidden lg:flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-500">
                <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-6">
                    <Search size={40} className="opacity-30" />
                </div>
                <p className="text-lg font-bold text-gray-600 dark:text-gray-400">Select a tenant to view details</p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">Click on any tenant from the list on the left</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default RentTracking;
