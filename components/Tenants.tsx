
import React, { useState } from 'react';
import { Tenant, Property, PropertyStatus } from '../types';
import { CURRENCY } from '../constants';
import { UserPlus, Mail, Phone, Home, Trash2, Share2, Copy, Check, Search, AlertTriangle, Clock } from 'lucide-react';

interface TenantsProps {
  tenants: Tenant[];
  properties: Property[];
  onAddTenant: (tenant: Omit<Tenant, 'id'>) => void;
  onDeleteTenant: (id: string) => void;
}

const Tenants: React.FC<TenantsProps> = ({ tenants, properties, onAddTenant, onDeleteTenant }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inviteModalOpen, setInviteModalOpen] = useState<{isOpen: boolean, tenantName: string, link: string}>({isOpen: false, tenantName: '', link: ''});
  const [copied, setCopied] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    propertyId: '',
    moveInDate: '',
    rentDueDate: '',
    cautionFee: 0,
  });

  const vacantProperties = properties.filter(p => p.status === PropertyStatus.Vacant);
  
  const isExpiringSoon = (dateStr: string) => {
    const due = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);
    
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    // Consider expiring if due within the next 30 days
    return diffDays >= 0 && diffDays <= 30;
  };

  const filteredTenants = tenants.filter(t => {
    const property = properties.find(p => p.id === t.propertyId);
    
    // Search Logic (Name, Email, Property Name, Address)
    const term = searchTerm.toLowerCase();
    const matchesSearch = 
      t.fullName.toLowerCase().includes(term) || 
      t.email.toLowerCase().includes(term) ||
      (property && (property.name.toLowerCase().includes(term) || property.address.toLowerCase().includes(term)));

    if (!matchesSearch) return false;

    // Filter Logic
    switch (filterType) {
        case 'overdue':
            return t.balance > 0;
        case 'paid':
             return t.balance <= 0;
        default:
            return true;
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTenant({
      ...formData,
      balance: 0 // Starts with 0 balance usually
    });
    setIsModalOpen(false);
    
    // Auto open invite modal
    const mockLink = `https://rentkenja.ng/invite/${Math.random().toString(36).substr(2, 6)}`;
    setInviteModalOpen({ isOpen: true, tenantName: formData.fullName, link: mockLink });

    setFormData({ fullName: '', phone: '', email: '', propertyId: '', moveInDate: '', rentDueDate: '', cautionFee: 0 });
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(inviteModalOpen.link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openInviteForExisting = (tenant: Tenant) => {
      const mockLink = `https://rentkenja.ng/invite/${tenant.id}`;
      setInviteModalOpen({ isOpen: true, tenantName: tenant.fullName, link: mockLink });
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Tenants</h1>
           <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 font-medium">Manage your tenants and their lease details.</p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 transition-colors shadow-sm shadow-green-200 dark:shadow-none text-sm font-bold w-full md:w-auto justify-center"
        >
          <UserPlus size={18} /> Add Tenant
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                  type="text" 
                  placeholder="Search tenant or property name..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 placeholder-gray-500 font-medium"
              />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 custom-scrollbar">
             {[
                 { id: 'all', label: 'All Tenants' },
                 { id: 'overdue', label: 'Overdue' }
             ].map(filter => (
                 <button
                    key={filter.id}
                    onClick={() => setFilterType(filter.id)}
                    className={`px-4 py-2.5 rounded-lg text-sm font-bold capitalize whitespace-nowrap transition-colors border ${
                        filterType === filter.id
                        ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white' 
                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                 >
                    {filter.label}
                 </button>
             ))}
          </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-700">
                    <tr>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider">Tenant</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider">Property</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider">Contact</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider">Rent Due</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider">Balance</th>
                        <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider">Share</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {filteredTenants.length > 0 ? filteredTenants.map((tenant) => {
                        const property = properties.find(p => p.id === tenant.propertyId);
                        const expiring = isExpiringSoon(tenant.rentDueDate);
                        
                        return (
                            <tr key={tenant.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 flex items-center justify-center font-bold text-sm">
                                            {tenant.fullName.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-gray-900 dark:text-white">{tenant.fullName}</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Since {new Date(tenant.moveInDate).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <Home size={16} className="text-gray-400" />
                                        <span className="text-sm text-gray-800 dark:text-gray-200 font-medium">{property ? property.name : 'Unassigned'}</span>
                                        {property?.status === PropertyStatus.Maintenance && (
                                            <span title="Under Maintenance" className="text-orange-500"><AlertTriangle size={14} /></span>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 font-medium">
                                            <Phone size={12} className="text-gray-400" /> {tenant.phone}
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 font-medium">
                                            <Mail size={12} className="text-gray-400" /> {tenant.email || '-'}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <span className={`text-sm font-medium ${expiring ? 'text-orange-600 dark:text-orange-400 font-bold' : 'text-gray-800 dark:text-gray-200'}`}>
                                            {new Date(tenant.rentDueDate).toLocaleDateString()}
                                        </span>
                                        {expiring && <Clock size={14} className="text-orange-500" />}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`text-sm font-bold ${tenant.balance > 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                                        {CURRENCY}{tenant.balance.toLocaleString()}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button 
                                            onClick={() => openInviteForExisting(tenant)}
                                            className="group flex items-center gap-2 bg-gray-50 dark:bg-gray-700 hover:bg-green-50 dark:hover:bg-green-900/30 text-gray-600 dark:text-gray-300 hover:text-green-700 dark:hover:text-green-300 px-3 py-1.5 rounded-lg transition-colors border border-gray-200 dark:border-gray-600 hover:border-green-200"
                                            title="Share Invite Link"
                                        >
                                            <Share2 size={14} className="group-hover:scale-110 transition-transform" />
                                            <span className="text-xs font-bold">Share</span>
                                        </button>
                                        <button 
                                            onClick={() => onDeleteTenant(tenant.id)} 
                                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                            title="Delete Tenant"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        );
                    }) : (
                        <tr>
                            <td colSpan={6} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                                <p>No tenants found matching your filter.</p>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
      </div>

      {/* Add Tenant Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 rounded-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Add New Tenant</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                <input required type="text" className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all dark:text-white text-gray-900 placeholder-gray-500" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} placeholder="e.g. John Doe" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Phone</label>
                  <input required type="tel" className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all dark:text-white text-gray-900 placeholder-gray-500" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="080..." />
                </div>
                <div>
                   <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Email</label>
                   <input type="email" className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all dark:text-white text-gray-900 placeholder-gray-500" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="email@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Assign Property</label>
                <select required className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all dark:text-white text-gray-900" value={formData.propertyId} onChange={e => setFormData({...formData, propertyId: e.target.value})}>
                  <option value="">Select a vacant property...</option>
                  {vacantProperties.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({CURRENCY}{p.rentAmount.toLocaleString()})</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Move In Date</label>
                    <input required type="date" className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all dark:text-white text-gray-900" value={formData.moveInDate} onChange={e => setFormData({...formData, moveInDate: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Next Rent Due</label>
                    <input required type="date" className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all dark:text-white text-gray-900" value={formData.rentDueDate} onChange={e => setFormData({...formData, rentDueDate: e.target.value})} />
                  </div>
              </div>
               <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Caution Fee ({CURRENCY})</label>
                  <input type="number" className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all dark:text-white text-gray-900" value={formData.cautionFee} onChange={e => setFormData({...formData, cautionFee: parseInt(e.target.value)})} />
                </div>

              <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg font-bold transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold shadow-sm shadow-green-200 dark:shadow-none transition-colors">Add Tenant</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Invitation Modal */}
      {inviteModalOpen.isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-white dark:bg-gray-800 rounded-xl w-full max-w-md p-6 text-center shadow-2xl animate-scale-in">
                <div className="mx-auto w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                    <Share2 className="text-green-600 dark:text-green-400" size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Tenant Added Successfully!</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm font-medium">
                    {inviteModalOpen.tenantName} has been registered. Share this unique invite link with them to access their tenant portal.
                </p>
                
                <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg mb-6">
                    <input 
                        type="text" 
                        readOnly 
                        value={inviteModalOpen.link} 
                        className="flex-1 bg-transparent text-sm text-gray-800 dark:text-gray-200 outline-none font-mono font-medium"
                    />
                    <button 
                        onClick={handleCopyLink}
                        className="p-2 hover:bg-white dark:hover:bg-gray-600 rounded-md transition-colors text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400"
                        title="Copy to clipboard"
                    >
                        {copied ? <Check size={18} className="text-green-600 dark:text-green-400"/> : <Copy size={18} />}
                    </button>
                </div>

                <button 
                    onClick={() => setInviteModalOpen({...inviteModalOpen, isOpen: false})} 
                    className="w-full bg-green-600 text-white py-2.5 rounded-lg font-bold hover:bg-green-700 transition-colors shadow-sm shadow-green-200 dark:shadow-none"
                >
                    Done
                </button>
            </div>
        </div>
      )}
    </div>
  );
};

export default Tenants;
