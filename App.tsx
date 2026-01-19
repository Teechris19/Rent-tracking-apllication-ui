
import React, { useState, useMemo, useEffect } from 'react';
import { 
  MOCK_PROPERTIES, 
  MOCK_TENANTS, 
  MOCK_PAYMENTS, 
  MOCK_MAINTENANCE 
} from './constants';
import { 
  Property, 
  Tenant, 
  Payment, 
  MaintenanceRequest, 
  Stats, 
  PropertyStatus, 
  MaintenanceStatus
} from './types';
import { CURRENCY } from './constants';
import Dashboard from './components/Dashboard';
import Properties from './components/Properties';
import Tenants from './components/Tenants';
import RentTracking from './components/RentTracking';
import Maintenance from './components/Maintenance';
import Settings from './components/Settings';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import TenantDashboard from './components/TenantDashboard';
import TenantSettings from './components/TenantSettings';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  Receipt, 
  Wrench, 
  Menu, 
  LogOut, 
  Settings as SettingsIcon, 
  Search, 
  Bell, 
  Plus,
  ChevronDown,
  UserCircle,
  Wallet,
  Calendar,
  AlertCircle,
  MapPin,
  Check,
  CheckCircle,
  Home,
  ArrowLeft,
  Phone,
  Mail,
  Download
} from 'lucide-react';

const App: React.FC = () => {
  // --- View State ---
  const [appState, setAppState] = useState<'landing' | 'login' | 'dashboard'>('landing');

  // --- Data State ---
  const [properties, setProperties] = useState<Property[]>(MOCK_PROPERTIES);
  const [tenants, setTenants] = useState<Tenant[]>(MOCK_TENANTS);
  const [payments, setPayments] = useState<Payment[]>(MOCK_PAYMENTS);
  const [maintenance, setMaintenance] = useState<MaintenanceRequest[]>(MOCK_MAINTENANCE);
  
  // Navigation State
  const [currentView, setCurrentView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [currentUserRole, setCurrentUserRole] = useState<'landlord' | 'tenant'>('landlord');
  
  // Theme State - Initialize from localStorage
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('rentKenjaTheme');
        return saved === 'dark';
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('rentKenjaTheme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('rentKenjaTheme', 'light');
    }
  }, [isDarkMode]);
  
  // Simulated Tenant Login (Hardcoded for MVP Demo)
  const currentTenantId = 't1'; 
  const currentTenant = tenants.find(t => t.id === currentTenantId);

  // --- Dynamic Notifications Logic ---
  const notifications = useMemo(() => {
    if (currentUserRole === 'landlord') {
        // Static mock notifications for landlord MVP
        return [
             { id: 1, title: 'Rent payment overdue', desc: 'Chioma Okafor - 15 Admiralty Way', type: 'alert' },
             { id: 2, title: 'New tenant inquiry', desc: 'Studio - Yaba Tech Area', type: 'info' }
        ];
    } else {
        // Tenant Notifications: Only show if rent is due
        const notifs = [];
        if (currentTenant && currentTenant.balance > 0) {
             notifs.push({ 
                id: 1, 
                title: 'Rent Payment Due', 
                desc: `You have an outstanding balance of ${CURRENCY}${currentTenant.balance.toLocaleString()}`, 
                type: 'alert' 
            });
        }
        return notifs;
    }
  }, [currentUserRole, currentTenant]);


  // --- Actions ---

  const handleLogin = (role: 'landlord' | 'tenant') => {
    setCurrentUserRole(role);
    setAppState('dashboard');
    setCurrentView(role === 'landlord' ? 'dashboard' : 'tenant-dashboard');
  };

  const handleLogout = () => {
    setAppState('landing');
    setCurrentUserRole('landlord'); // Reset default
    setCurrentView('dashboard');
    setIsUserMenuOpen(false);
    setIsNotificationsOpen(false);
  };

  const handleAddProperty = (newProp: Omit<Property, 'id' | 'status'>) => {
    const property: Property = {
      ...newProp,
      id: Math.random().toString(36).substr(2, 9),
      status: PropertyStatus.Vacant
    };
    setProperties([...properties, property]);
  };

  const handleDeleteProperty = (id: string) => {
    if (confirm('Are you sure? This will remove the property.')) {
      setProperties(properties.filter(p => p.id !== id));
    }
  };

  const handleAddTenant = (newTenant: Omit<Tenant, 'id'>) => {
    const tenantId = Math.random().toString(36).substr(2, 9);
    const tenant: Tenant = { ...newTenant, id: tenantId };
    
    // Add tenant
    setTenants([...tenants, tenant]);
    
    // Update property status to occupied
    setProperties(properties.map(p => 
      p.id === newTenant.propertyId 
        ? { ...p, status: PropertyStatus.Occupied, tenantId: tenantId }
        : p
    ));
  };

  const handleDeleteTenant = (id: string) => {
     if (confirm('Remove this tenant? Property will be marked Vacant.')) {
         const tenant = tenants.find(t => t.id === id);
         setTenants(tenants.filter(t => t.id !== id));
         if (tenant) {
             setProperties(properties.map(p => p.id === tenant.propertyId ? { ...p, status: PropertyStatus.Vacant, tenantId: undefined } : p));
         }
     }
  };

  const handleAddPayment = (newPayment: Omit<Payment, 'id'>) => {
    const payment: Payment = { ...newPayment, id: Math.random().toString(36).substr(2, 9) };
    setPayments([...payments, payment]);
    
    // Update Tenant Balance Logic
    setTenants(tenants.map(t => 
      t.id === newPayment.tenantId 
        ? { ...t, balance: t.balance - newPayment.amount } 
        : t
    ));
  };

  const handleMaintenanceUpdate = (id: string, status: MaintenanceStatus) => {
    setMaintenance(maintenance.map(m => m.id === id ? { ...m, status } : m));
  };

  const handleAddMaintenanceRequest = (request: Omit<MaintenanceRequest, 'id' | 'dateSubmitted' | 'status'>) => {
      const newRequest: MaintenanceRequest = {
          ...request,
          id: Math.random().toString(36).substr(2, 9),
          dateSubmitted: new Date().toISOString().split('T')[0],
          status: MaintenanceStatus.Pending
      };
      setMaintenance([newRequest, ...maintenance]);
  };

  // --- Derived Data ---
  const stats: Stats = useMemo(() => {
    return {
      totalProperties: properties.length,
      occupied: properties.filter(p => p.status === PropertyStatus.Occupied).length,
      vacant: properties.filter(p => p.status === PropertyStatus.Vacant).length,
      totalExpectedRent: 10500000, // Matching the screenshot mock
      totalCollectedRent: 8200000, // Matching the screenshot mock
      outstandingBalance: 2300000, // Matching the screenshot mock
    };
  }, [properties, payments, tenants]);


  // --- Render Layout Helpers ---

  const SidebarItem = ({ id, label, icon: Icon }: any) => (
    <button
      onClick={() => { setCurrentView(id); setIsSidebarOpen(false); }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all mb-1 ${
        currentView === id 
          ? 'bg-green-50 text-green-700 border-r-4 border-green-600 font-bold dark:bg-green-900/20 dark:text-green-400' 
          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200'
      }`}
    >
      <Icon size={20} />
      <span className="">{label}</span>
    </button>
  );

  // --- View Rendering Logic ---

  if (appState === 'landing') {
    return (
      <LandingPage 
        onLoginClick={() => setAppState('login')} 
        onGetStartedClick={() => setAppState('login')} 
      />
    );
  }

  if (appState === 'login') {
    return (
      <LoginPage 
        onLogin={handleLogin} 
        onBack={() => setAppState('landing')} 
      />
    );
  }

  // Dashboard / App View
  return (
    <div className={`flex h-screen overflow-hidden font-sans ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-30 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transform transition-transform duration-200 ease-in-out lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 h-20 flex items-center">
          <div className="flex items-center gap-2">
            <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg">
                <Building2 className="text-green-600 dark:text-green-400 h-6 w-6" />
            </div>
            <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white leading-tight">Rent Kenja</h2>
                <p className="text-xs text-gray-500 font-semibold dark:text-gray-400">Manage with ease</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-1 mt-4">
          {currentUserRole === 'landlord' ? (
            <>
              <SidebarItem id="dashboard" label="Dashboard" icon={LayoutDashboard} />
              <SidebarItem id="properties" label="Properties" icon={Building2} />
              <SidebarItem id="tenants" label="Tenants" icon={Users} />
              <SidebarItem id="rent" label="Payments" icon={Receipt} />
              <SidebarItem id="maintenance" label="Maintenance" icon={Wrench} />
              <SidebarItem id="settings" label="Settings" icon={SettingsIcon} />
            </>
          ) : (
             <>
               <SidebarItem id="tenant-dashboard" label="My Home" icon={Home} />
               <SidebarItem id="property-details" label="Property Details" icon={Building2} />
               <SidebarItem id="payment-history" label="Payment History" icon={Receipt} />
               <SidebarItem id="maintenance" label="Maintenance" icon={Wrench} />
               <SidebarItem id="settings" label="Settings" icon={SettingsIcon} />
             </>
          )}
        </nav>

        <div className="absolute bottom-0 w-full p-6 border-t border-gray-200 dark:border-gray-800">
           <button 
             onClick={handleLogout}
             className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 w-full transition-colors font-medium"
           >
             <LogOut size={20} />
             <span className="">Log Out</span>
           </button>
        </div>
      </aside>

      {/* Main Layout */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-white md:bg-[#f8f9fa] dark:bg-gray-900 md:dark:bg-gray-900 transition-colors duration-300">
        
        {/* Top Header */}
        <header className="bg-white dark:bg-gray-900 h-20 border-b border-gray-200 dark:border-gray-800 px-8 flex items-center justify-between z-10 shrink-0">
           <div className="flex items-center gap-4 lg:hidden">
              <button onClick={() => setIsSidebarOpen(true)} className="text-gray-700 dark:text-gray-200">
                <Menu size={24} />
              </button>
           </div>
           
           {/* Search Bar */}
           {currentUserRole === 'landlord' ? (
             <div className="hidden md:flex items-center max-w-md w-full relative">
                 <Search className="absolute left-3 text-gray-500 dark:text-gray-400" size={18} />
                 <input 
                   type="text" 
                   placeholder="Search properties, tenants..." 
                   className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all placeholder-gray-500 dark:placeholder-gray-500 font-medium"
                 />
             </div>
           ) : (
             <div className="hidden md:block" />
           )}

           {/* Right Actions */}
           <div className="flex items-center gap-6">
               
               {/* Notifications */}
               <div className="relative">
                 <button 
                    onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                    className="relative text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 outline-none p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                 >
                     <Bell size={20} />
                     {notifications.length > 0 && (
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>
                     )}
                 </button>

                 {isNotificationsOpen && (
                   <>
                     <div className="fixed inset-0 z-40" onClick={() => setIsNotificationsOpen(false)}></div>
                     {/* Responsive Dropdown: Fixed full width on small screens, absolute & scoped on larger screens */}
                     <div className="fixed top-20 right-4 w-[calc(100vw-2rem)] md:absolute md:top-full md:right-0 md:w-80 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 z-50 animate-fade-in overflow-hidden">
                        <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-700">
                            <h3 className="font-bold text-gray-900 dark:text-white">Notifications</h3>
                        </div>
                        <div className="max-h-[400px] overflow-y-auto">
                            {notifications.length > 0 ? (
                                notifications.map((notif) => (
                                    <div key={notif.id} className="px-5 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-0">
                                        <div className="flex gap-3 items-start">
                                            <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${notif.type === 'alert' ? 'bg-red-500' : 'bg-blue-500'}`}></div>
                                            <div>
                                                <p className="text-sm font-bold text-gray-800 dark:text-gray-200">{notif.title}</p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{notif.desc}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="px-5 py-8 text-center text-gray-500 dark:text-gray-400 text-sm font-medium">
                                    No new notifications
                                </div>
                            )}
                        </div>
                        {notifications.length > 0 && (
                            <div className="p-3 text-center bg-gray-50 dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
                                <button className="text-xs font-bold text-green-600 dark:text-green-400 hover:text-green-700 transition-colors">
                                    View all notifications
                                </button>
                            </div>
                        )}
                     </div>
                   </>
                 )}
               </div>
               
               {currentUserRole === 'landlord' && (
                 <button 
                    onClick={() => setCurrentView('properties')}
                    className="hidden md:flex items-center gap-2 bg-green-500 text-white px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-green-600 transition-colors shadow-sm shadow-green-200"
                 >
                    <Plus size={18} /> Add Property
                 </button>
               )}

               <div className="relative pl-6 border-l border-gray-200 dark:border-gray-700">
                   <button 
                     onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                     className="flex items-center gap-3 outline-none"
                   >
                       <img src="https://i.pravatar.cc/150?u=theresa" alt="Profile" className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-600 object-cover" />
                       <div className="hidden md:block text-left">
                           <p className="text-sm font-bold text-gray-900 dark:text-gray-200 leading-none">Theresa Christopher</p>
                           <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 capitalize font-medium">{currentUserRole}</p>
                       </div>
                       <ChevronDown size={16} className={`text-gray-500 transition-transform hidden md:block ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                   </button>
                   
                   {/* User Dropdown */}
                   {isUserMenuOpen && (
                     <>
                        <div className="fixed inset-0 z-40" onClick={() => setIsUserMenuOpen(false)}></div>
                        <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 z-50 animate-scale-in origin-top-right overflow-hidden">
                           <div className="p-2">
                             <button 
                               onClick={() => { setCurrentView('settings'); setIsUserMenuOpen(false); }}
                               className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors font-medium"
                             >
                               <SettingsIcon size={16} /> Profile Settings
                             </button>
                             <div className="my-1 border-t border-gray-100 dark:border-gray-700"></div>
                             <button 
                               onClick={handleLogout}
                               className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors font-medium"
                             >
                               <LogOut size={16} /> Log Out
                             </button>
                           </div>
                        </div>
                     </>
                   )}
               </div>
           </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-auto bg-white md:bg-[#f8f9fa] dark:bg-gray-900 md:dark:bg-gray-900 p-4 md:p-8 transition-colors duration-300">
          {currentUserRole === 'landlord' && (
             <>
                {currentView === 'dashboard' && (
                  <Dashboard 
                    stats={stats} 
                    properties={properties} 
                    tenants={tenants} 
                    maintenance={maintenance}
                    onNavigate={setCurrentView}
                  />
                )}
                {currentView === 'properties' && (
                  <Properties 
                    properties={properties} 
                    onAddProperty={handleAddProperty}
                    onDeleteProperty={handleDeleteProperty}
                  />
                )}
                {currentView === 'tenants' && (
                  <Tenants 
                    tenants={tenants} 
                    properties={properties} 
                    onAddTenant={handleAddTenant}
                    onDeleteTenant={handleDeleteTenant}
                  />
                )}
                {currentView === 'rent' && (
                  <RentTracking 
                    tenants={tenants} 
                    properties={properties} 
                    payments={payments}
                    onAddPayment={handleAddPayment}
                  />
                )}
                {currentView === 'maintenance' && (
                  <Maintenance 
                    requests={maintenance}
                    properties={properties}
                    tenants={tenants}
                    onUpdateStatus={handleMaintenanceUpdate}
                    userType="landlord"
                  />
                )}
                {currentView === 'settings' && (
                   <Settings isDarkMode={isDarkMode} onToggleTheme={setIsDarkMode} />
                )}
             </>
          )}

          {currentUserRole === 'tenant' && (
            <>
              {/* My Home View (New Tenant Dashboard) */}
              {currentView === 'tenant-dashboard' && (
                 <TenantDashboard 
                    tenant={currentTenant!}
                    property={properties.find(p => p.id === currentTenant?.propertyId)}
                    payments={payments.filter(p => p.tenantId === currentTenantId)}
                    maintenanceRequests={maintenance.filter(m => m.tenantId === currentTenantId)}
                    onAddMaintenance={handleAddMaintenanceRequest}
                 />
              )}

              {/* Property Details View */}
              {currentView === 'property-details' && (
                  <div className="max-w-4xl mx-auto pb-12">
                    {/* Design Header */}
                    <div className="mb-8 border-b border-gray-200 dark:border-gray-700 pb-4">
                        <div className="flex items-center gap-2 text-[#13ec5b] mb-2">
                             <Building2 size={32} />
                             <span className="text-2xl font-bold text-[#0d1b12] dark:text-white tracking-tight">Rent Kenja</span>
                        </div>
                        <h1 className="text-[#0d1b12] dark:text-white tracking-tight text-[28px] font-bold leading-tight">
                            My Property Details
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal pt-1">
                            View details about your currently assigned residence.
                        </p>
                    </div>

                    {properties.find(p => p.id === currentTenant?.propertyId) ? (
                        <div className="space-y-6">
                             {/* Main Card */}
                             <div className="bg-white dark:bg-[#1a2e22] rounded-xl border border-green-100 dark:border-gray-700 overflow-hidden shadow-sm">
                                <div className="h-48 w-full bg-cover bg-center relative" style={{ backgroundImage: `url('${properties.find(p => p.id === currentTenant?.propertyId)?.image || 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgtdMZbGl0JN87BhtlAAvf74VhFde_s1WY9zuGJJlMkMgiX2YshHkG6qF4I1mq1cd20P89pkP56iMCZEeT7JUJMf0i1SQLMRt8lSfX8N2glaQ2YsD_S6uln4WzkfPHvp0sKg-C--xXWpt4ckEQFPVc5LsbgOxjAvbsD8yLhnC2j7_JIvcTKlimW4SXOm4TU6aYrJxt2zfzhLDZzzF_41YMkxxjIFVaX3x7CyURU9Es0kXq7Nthnz3K-jXKp56R6TrmKQrTIvHDEayl'}')` }}>
                                    <div className="absolute top-4 right-4 bg-[#13ec5b] text-[#102216] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                                        Active Lease
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                </div>

                                <div className="p-6">
                                    <div className="flex flex-col md:flex-row justify-between items-start mb-6 gap-4">
                                        <div>
                                            <h2 className="text-2xl font-bold text-[#0d1b12] dark:text-white mb-1">{properties.find(p => p.id === currentTenant?.propertyId)?.name}</h2>
                                            <p className="text-gray-500 dark:text-gray-400 flex items-center text-sm font-medium gap-1">
                                                <MapPin size={18} className="text-gray-400" />
                                                {properties.find(p => p.id === currentTenant?.propertyId)?.address}
                                            </p>
                                        </div>
                                        <div className="md:text-right">
                                            <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Rent Amount</div>
                                            <div className="text-xl font-bold text-[#0d1b12] dark:text-white">{CURRENCY}{properties.find(p => p.id === currentTenant?.propertyId)?.rentAmount.toLocaleString()}</div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">per {properties.find(p => p.id === currentTenant?.propertyId)?.frequency.toLowerCase()}</div>
                                        </div>
                                    </div>

                                    <hr className="border-gray-100 dark:border-gray-700 my-4"/>

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Property Type</span>
                                            <span className="text-base font-bold text-[#0d1b12] dark:text-white">{properties.find(p => p.id === currentTenant?.propertyId)?.type}</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Furnishing</span>
                                            <span className="text-base font-bold text-[#0d1b12] dark:text-white">Semi-Furnished</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Move-in Date</span>
                                            <span className="text-base font-bold text-[#0d1b12] dark:text-white">{new Date(currentTenant!.moveInDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Lease Expires</span>
                                            <span className="text-base font-bold text-[#0d1b12] dark:text-white">Dec 31, 2025</span>
                                        </div>
                                    </div>
                                </div>
                             </div>

                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Amenities */}
                                <div className="bg-white dark:bg-[#1a2e22] rounded-xl border border-green-100 dark:border-gray-700 p-6 shadow-sm">
                                    <h3 className="text-lg font-bold text-[#0d1b12] dark:text-white mb-4 flex items-center gap-2">
                                        <CheckCircle className="text-[#13ec5b]" size={20} />
                                        Included Amenities
                                    </h3>
                                    <ul className="space-y-3">
                                        {[
                                            "24/7 Power Supply (Service Charge)",
                                            "Treated Water",
                                            "Security Patrol",
                                            "Dedicated Parking Spot"
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-center text-sm font-medium text-gray-600 dark:text-gray-300">
                                                <span className="w-1.5 h-1.5 bg-[#13ec5b] rounded-full mr-2"></span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Property Manager */}
                                <div className="bg-white dark:bg-[#1a2e22] rounded-xl border border-green-100 dark:border-gray-700 p-6 shadow-sm">
                                    <h3 className="text-lg font-bold text-[#0d1b12] dark:text-white mb-4 flex items-center gap-2">
                                        <UserCircle className="text-[#13ec5b]" size={20} />
                                        Property Manager
                                    </h3>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-xl font-bold text-gray-600 dark:text-gray-400">
                                            TC
                                        </div>
                                        <div>
                                            <p className="text-base font-bold text-[#0d1b12] dark:text-white">Theresa Christopher</p>
                                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Landlord Representative</p>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 text-sm font-medium text-gray-600 dark:text-gray-300">
                                            <Phone size={18} className="text-gray-400" />
                                            +234 801 234 5678
                                        </div>
                                        <div className="flex items-center gap-3 text-sm font-medium text-gray-600 dark:text-gray-300">
                                            <Mail size={18} className="text-gray-400" />
                                            manager@rentkeja.com
                                        </div>
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                                        <button className="w-full text-center text-[#13ec5b] font-bold text-sm hover:underline">Send Message</button>
                                    </div>
                                </div>
                             </div>

                             <div className="flex flex-col-reverse sm:flex-row items-center gap-3 pt-4">
                                <button 
                                    onClick={() => setCurrentView('tenant-dashboard')}
                                    className="flex w-full sm:w-auto justify-center rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent px-6 py-3 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 gap-2 items-center"
                                >
                                    <ArrowLeft size={16} /> Back to Dashboard
                                </button>
                             </div>

                             <div className="mt-4 text-center sm:text-left">
                                <p className="text-xs text-gray-400 dark:text-gray-600 font-medium">
                                    * Property details are managed by your landlord. Contact them for any discrepancies.
                                </p>
                             </div>
                        </div>
                    ) : (
                        <p className="text-gray-500 text-sm">No property assigned.</p>
                    )}
                  </div>
              )}

              {/* Payment History View */}
              {currentView === 'payment-history' && (
                  <div className="max-w-5xl mx-auto space-y-8 animate-fade-in pb-10">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Payment History</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">View your complete payment record, outstanding balance, and upcoming dues.</p>
                      </div>
                      <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm">
                        <Download size={16} />
                        Statement
                      </button>
                    </div>

                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Outstanding Balance */}
                      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-6 opacity-10">
                            <Wallet size={100} className="text-red-500" />
                        </div>
                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Outstanding Balance</h3>
                            <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg text-red-600 dark:text-red-400">
                              <Wallet size={20} />
                            </div>
                        </div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-3">
                              <span className="text-3xl font-extrabold text-gray-900 dark:text-white">{CURRENCY}{currentTenant?.balance.toLocaleString()}</span>
                              {currentTenant?.balance > 0 && (
                                  <span className="bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">Overdue</span>
                              )}
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-medium">
                              {currentTenant?.balance > 0 ? "Due immediately" : "All caught up"}
                            </p>
                        </div>
                      </div>

                      {/* Next Rent Due */}
                      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-6 opacity-10">
                            <Calendar size={100} className="text-green-500" />
                        </div>
                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Next Rent Due</h3>
                            <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg text-green-600 dark:text-green-400">
                              <Calendar size={20} />
                            </div>
                        </div>
                        <div className="relative z-10">
                            <span className="text-3xl font-extrabold text-gray-900 dark:text-white">
                                {new Date(currentTenant!.rentDueDate).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
                            </span>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-medium">Rent for upcoming period</p>
                        </div>
                      </div>
                    </div>

                    {/* Transaction History Table */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                            <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Transaction History</h3>
                            <button className="text-xs font-bold text-green-600 dark:text-green-400 hover:text-green-700 transition-colors">View All</button>
                        </div>
                        
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-100 dark:border-gray-700">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Description</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Method</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {payments.filter(p => p.tenantId === currentTenantId).length > 0 ? (
                                        payments
                                        .filter(p => p.tenantId === currentTenantId)
                                        .sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                                        .map((payment) => (
                                            <tr key={payment.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 dark:text-white">
                                                    {new Date(payment.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-bold text-gray-900 dark:text-white">{payment.note || 'Rent Payment'}</span>
                                                        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">One-time payment</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-600 dark:text-gray-300">
                                                    <div className="flex items-center gap-2">
                                                        {payment.method}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800">
                                                        Successful
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold text-gray-900 dark:text-white">
                                                    {CURRENCY}{payment.amount.toLocaleString()}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                                                <p>No payment history recorded.</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                  </div>
              )}
              
              {currentView === 'maintenance' && (
                  <Maintenance 
                    requests={maintenance}
                    properties={properties}
                    tenants={tenants}
                    onUpdateStatus={handleMaintenanceUpdate}
                    onAddRequest={handleAddMaintenanceRequest}
                    userType="tenant"
                    currentTenantId={currentTenantId}
                  />
              )}

              {currentView === 'settings' && (
                   <TenantSettings 
                      tenant={currentTenant!}
                      property={properties.find(p => p.id === currentTenant?.propertyId)}
                      isDarkMode={isDarkMode} 
                      onToggleTheme={setIsDarkMode} 
                   />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
