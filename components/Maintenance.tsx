import React, { useState } from 'react';
import { MaintenanceRequest, MaintenanceStatus, Property, Tenant } from '../types';
import { Wrench, CheckCircle, Clock, AlertTriangle, Plus, X, Image as ImageIcon } from 'lucide-react';

interface MaintenanceProps {
  requests: MaintenanceRequest[];
  properties: Property[];
  tenants: Tenant[];
  onUpdateStatus: (id: string, status: MaintenanceStatus) => void;
  onAddRequest?: (request: Omit<MaintenanceRequest, 'id' | 'dateSubmitted' | 'status'>) => void;
  userType: 'landlord' | 'tenant';
  currentTenantId?: string; // For tenant view
}

const Maintenance: React.FC<MaintenanceProps> = ({ requests, properties, tenants, onUpdateStatus, onAddRequest, userType, currentTenantId }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [description, setDescription] = useState('');

  const displayRequests = userType === 'landlord' 
    ? requests 
    : requests.filter(r => r.tenantId === currentTenantId);

  const getStatusIcon = (status: MaintenanceStatus) => {
    switch (status) {
      case MaintenanceStatus.Resolved: return <CheckCircle size={18} className="text-green-600" />;
      case MaintenanceStatus.InProgress: return <Wrench size={18} className="text-blue-600" />;
      default: return <Clock size={18} className="text-orange-600" />;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onAddRequest && currentTenantId) {
        // Find property ID for the current tenant
        const tenant = tenants.find(t => t.id === currentTenantId);
        if (tenant) {
            onAddRequest({
                tenantId: currentTenantId,
                propertyId: tenant.propertyId,
                description: description,
            });
            setIsModalOpen(false);
            setDescription('');
        }
    }
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Maintenance Requests</h1>
        {userType === 'tenant' && (
            <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm shadow-green-200 dark:shadow-none font-medium"
            >
                <Plus size={18} /> New Request
            </button>
        )}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        {displayRequests.length > 0 ? (
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
             {displayRequests.map(req => {
               const property = properties.find(p => p.id === req.propertyId);
               const tenant = tenants.find(t => t.id === req.tenantId);

               return (
                 <div key={req.id} className="p-6 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-700 dark:text-gray-300">
                          <AlertTriangle size={24} />
                        </div>
                        <div>
                          <p className="text-gray-900 dark:text-white font-semibold text-lg">{req.description}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 font-medium">
                            {userType === 'landlord' && <span className="font-bold text-gray-800 dark:text-gray-200">{tenant?.fullName} • </span>}
                            {property?.name}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">Submitted: {req.dateSubmitted}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 w-full md:w-auto mt-4 md:mt-0">
                       <div className="flex items-center gap-2 px-3 py-1 bg-gray-50 dark:bg-gray-700 rounded border border-gray-200 dark:border-gray-600">
                          {getStatusIcon(req.status)}
                          <span className="text-sm font-bold text-gray-700 dark:text-gray-200">{req.status}</span>
                       </div>
                       
                       {userType === 'landlord' && req.status !== MaintenanceStatus.Resolved && (
                         <div className="flex gap-2">
                            {req.status === MaintenanceStatus.Pending && (
                                <button 
                                  onClick={() => onUpdateStatus(req.id, MaintenanceStatus.InProgress)}
                                  className="text-xs bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 px-3 py-1 rounded hover:bg-blue-100 dark:hover:bg-blue-900/40 font-bold border border-blue-100 dark:border-blue-900/30"
                                >
                                  Start
                                </button>
                            )}
                            <button 
                                onClick={() => onUpdateStatus(req.id, MaintenanceStatus.Resolved)}
                                className="text-xs bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 px-3 py-1 rounded hover:bg-green-100 dark:hover:bg-green-900/40 font-bold border border-green-100 dark:border-green-900/30"
                            >
                                Resolve
                            </button>
                         </div>
                       )}
                    </div>
                 </div>
               );
             })}
          </div>
        ) : (
          <div className="p-12 text-center text-gray-500 dark:text-gray-400">
            <Wrench size={48} className="mx-auto mb-3 opacity-30" />
            <p className="font-medium">No maintenance requests found.</p>
          </div>
        )}
      </div>

      {/* New Request Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-white dark:bg-gray-800 rounded-xl w-full max-w-lg p-6 shadow-2xl animate-scale-in">
                <div className="flex justify-between items-center mb-6 border-b border-gray-100 dark:border-gray-700 pb-4">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Submit Maintenance Request</h2>
                    <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-800 dark:text-gray-200 mb-2">
                            Describe the issue
                        </label>
                        <textarea 
                            required
                            rows={4}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="e.g. The kitchen tap is leaking and causing a puddle..."
                            className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-gray-900 dark:text-white placeholder-gray-500"
                        />
                    </div>

                    <div className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex flex-col items-center justify-center text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 cursor-not-allowed">
                        <ImageIcon size={32} className="mb-2 opacity-50" />
                        <span className="text-sm font-medium">Image upload coming soon</span>
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <button 
                            type="button" 
                            onClick={() => setIsModalOpen(false)} 
                            className="px-5 py-2.5 text-gray-700 dark:text-gray-300 font-bold hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            className="px-5 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold shadow-md transition-colors"
                        >
                            Submit Request
                        </button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};

export default Maintenance;