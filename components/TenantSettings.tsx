
import React, { useState } from 'react';
import { Tenant, Property } from '../types';
import { User, Home, Lock, Bell, Mail, Phone, Moon, Sun } from 'lucide-react';

interface TenantSettingsProps {
  tenant: Tenant;
  property?: Property;
  isDarkMode: boolean;
  onToggleTheme: (isDark: boolean) => void;
}

const TenantSettings: React.FC<TenantSettingsProps> = ({ tenant, property, isDarkMode, onToggleTheme }) => {
  const [email, setEmail] = useState(tenant.email);
  const [phone, setPhone] = useState(tenant.phone);
  
  const [rentReminders, setRentReminders] = useState(true);
  const [paymentReceipts, setPaymentReceipts] = useState(true);
  const [maintenanceUpdates, setMaintenanceUpdates] = useState(false);

  return (
    <div className="max-w-5xl mx-auto pb-12 animate-fade-in">
      <div className="mb-8 border-b border-gray-200 dark:border-gray-700 pb-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Account Settings</h1>
        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Manage your contact information, security preferences, and notification settings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="p-6 text-center border-b border-gray-100 dark:border-gray-700">
               <div className="w-20 h-20 mx-auto bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-2xl font-bold text-green-700 dark:text-green-400 mb-4">
                  {tenant.fullName.charAt(0)}
               </div>
               <h2 className="text-lg font-bold text-gray-900 dark:text-white">{tenant.fullName}</h2>
               <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Tenant since {new Date(tenant.moveInDate).toLocaleDateString(undefined, {month: 'short', year: 'numeric'})}</p>
            </div>
            
            <div className="p-6 space-y-6">
               <div>
                  <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Current Unit</p>
                  <div className="flex items-start gap-3">
                     <Home size={18} className="text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
                     <p className="text-sm font-bold text-gray-800 dark:text-gray-200 leading-snug">
                       {property ? `${property.name}, ${property.address}` : 'No Unit Assigned'}
                     </p>
                  </div>
               </div>
               
               <div>
                  <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Landlord</p>
                  <div className="flex items-center gap-3">
                     <User size={18} className="text-green-600 dark:text-green-400 shrink-0" />
                     <p className="text-sm font-bold text-gray-800 dark:text-gray-200">Theresa Christopher</p>
                  </div>
               </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-700/30 border-t border-gray-100 dark:border-gray-700 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 font-medium">
               <Lock size={12} />
               Profile details are managed by your landlord.
            </div>
          </div>
        </div>

        {/* Right Column - Forms */}
        <div className="lg:col-span-2 space-y-6">
           
           {/* Contact Information */}
           <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center justify-between mb-6">
                 <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Contact Information</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Update how we can reach you.</p>
                 </div>
                 <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-500 dark:text-gray-400">
                    <User size={20} />
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                 <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">Email Address</label>
                    <div className="relative">
                       <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                       <input 
                         type="email" 
                         value={email}
                         onChange={(e) => setEmail(e.target.value)}
                         className="w-full pl-10 p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 outline-none transition-all font-medium"
                       />
                    </div>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">Phone Number</label>
                    <div className="relative">
                       <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                       <input 
                         type="text" 
                         value={phone}
                         onChange={(e) => setPhone(e.target.value)}
                         className="w-full pl-10 p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 outline-none transition-all font-medium"
                       />
                    </div>
                 </div>
              </div>

              <div className="flex justify-end">
                 <button className="px-5 py-2.5 bg-green-600 text-white text-sm font-bold rounded-lg hover:bg-green-700 transition-colors shadow-sm shadow-green-200 dark:shadow-none">
                    Save Changes
                 </button>
              </div>
           </div>

           {/* Notification Preferences */}
           <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center justify-between mb-6">
                 <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Notification Preferences</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Choose what updates you want to receive.</p>
                 </div>
                 <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-500 dark:text-gray-400">
                    <Bell size={20} />
                 </div>
              </div>

              <div className="space-y-6">
                 {/* Rent Reminders */}
                 <div className="flex items-center justify-between">
                    <div>
                       <p className="text-sm font-bold text-gray-900 dark:text-white">Rent Reminders</p>
                       <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Get notified 3 days before rent is due via SMS.</p>
                    </div>
                    <button 
                       onClick={() => setRentReminders(!rentReminders)}
                       className={`w-12 h-6 rounded-full relative transition-colors duration-200 ${rentReminders ? 'bg-green-600' : 'bg-gray-200 dark:bg-gray-600'}`}
                    >
                       <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform duration-200 shadow-sm ${rentReminders ? 'translate-x-6' : 'translate-x-0'}`}></span>
                    </button>
                 </div>

                 {/* Payment Receipts */}
                 <div className="flex items-center justify-between">
                    <div>
                       <p className="text-sm font-bold text-gray-900 dark:text-white">Payment Receipts</p>
                       <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Receive email confirmation when payment is approved.</p>
                    </div>
                    <button 
                       onClick={() => setPaymentReceipts(!paymentReceipts)}
                       className={`w-12 h-6 rounded-full relative transition-colors duration-200 ${paymentReceipts ? 'bg-green-600' : 'bg-gray-200 dark:bg-gray-600'}`}
                    >
                       <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform duration-200 shadow-sm ${paymentReceipts ? 'translate-x-6' : 'translate-x-0'}`}></span>
                    </button>
                 </div>

                 {/* Maintenance Updates */}
                 <div className="flex items-center justify-between">
                    <div>
                       <p className="text-sm font-bold text-gray-900 dark:text-white">Maintenance Updates</p>
                       <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Alerts when your reported issues are updated.</p>
                    </div>
                    <button 
                       onClick={() => setMaintenanceUpdates(!maintenanceUpdates)}
                       className={`w-12 h-6 rounded-full relative transition-colors duration-200 ${maintenanceUpdates ? 'bg-green-600' : 'bg-gray-200 dark:bg-gray-600'}`}
                    >
                       <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform duration-200 shadow-sm ${maintenanceUpdates ? 'translate-x-6' : 'translate-x-0'}`}></span>
                    </button>
                 </div>
              </div>
           </div>

           {/* Appearance */}
           <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center justify-between">
                 <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Appearance</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Customize your interface theme.</p>
                 </div>
                 <div className="flex bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
                   <button 
                     onClick={() => onToggleTheme(false)}
                     className={`p-2 rounded-md transition-all flex items-center gap-2 text-xs font-bold ${!isDarkMode ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white'}`}
                   >
                     <Sun size={14} /> Light
                   </button>
                   <button 
                     onClick={() => onToggleTheme(true)}
                     className={`p-2 rounded-md transition-all flex items-center gap-2 text-xs font-bold ${isDarkMode ? 'bg-gray-800 text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white'}`}
                   >
                     <Moon size={14} /> Dark
                   </button>
                 </div>
              </div>
           </div>

        </div>
      </div>
    </div>
  );
};

export default TenantSettings;
