
import React, { useState, useRef } from 'react';
import { Property, PropertyType, RentFrequency, PropertyStatus } from '../types';
import { CURRENCY } from '../constants';
import { Building, MapPin, Plus, Trash2, Edit2, Filter, Search, Upload, X, Image as ImageIcon } from 'lucide-react';

interface PropertiesProps {
  properties: Property[];
  onAddProperty: (property: Omit<Property, 'id' | 'status'>) => void;
  onDeleteProperty: (id: string) => void;
}

const Properties: React.FC<PropertiesProps> = ({ properties, onAddProperty, onDeleteProperty }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    address: '',
    type: PropertyType.Apartment,
    rentAmount: 0,
    frequency: RentFrequency.Yearly,
    image: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddProperty(formData);
    setIsModalOpen(false);
    setFormData({ name: '', address: '', type: PropertyType.Apartment, rentAmount: 0, frequency: RentFrequency.Yearly, image: '' });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const getStatusColor = (status: PropertyStatus) => {
    switch (status) {
      case PropertyStatus.Occupied: return 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 border border-green-200 dark:border-green-800';
      case PropertyStatus.Vacant: return 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-300 border border-red-100 dark:border-red-900/30';
      case PropertyStatus.Maintenance: return 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300 border border-orange-200 dark:border-orange-800';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getCategory = (type: PropertyType) => {
    return type === PropertyType.Shop ? 'Commercial' : 'Residential';
  };

  const filteredProperties = properties.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || p.status.toLowerCase() === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Properties</h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 font-medium">Manage your portfolio and track occupancy.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 transition-colors shadow-sm shadow-green-200 dark:shadow-none font-bold text-sm"
        >
          <Plus size={18} /> Add Property
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                  type="text" 
                  placeholder="Search by name or location..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:ring-2 focus:ring-green-500 outline-none text-gray-900 dark:text-white"
              />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
             {['all', 'occupied', 'vacant', 'maintenance'].map(status => (
                 <button
                    key={status}
                    onClick={() => setFilterType(status)}
                    className={`px-4 py-2.5 rounded-lg text-sm font-bold capitalize whitespace-nowrap transition-colors border ${
                        filterType === status 
                        ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white' 
                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                 >
                    {status}
                 </button>
             ))}
          </div>
      </div>

      {/* List/Table View */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Desktop Header */}
        <div className="hidden md:grid grid-cols-12 gap-4 p-5 border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
           <div className="col-span-5">Property Details</div>
           <div className="col-span-2">Type</div>
           <div className="col-span-3">Rent Amount</div>
           <div className="col-span-2">Status</div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {filteredProperties.length > 0 ? filteredProperties.map((property) => (
                <div key={property.id} className="p-5 flex flex-col md:grid md:grid-cols-12 gap-4 items-start md:items-center hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors group">
                    
                    {/* Property Details */}
                    <div className="col-span-5 flex items-start sm:items-center gap-4 w-full">
                        <img 
                            src={property.image || `https://picsum.photos/seed/${property.id}/200/200`} 
                            alt={property.name} 
                            className="w-20 h-20 md:w-16 md:h-16 rounded-lg object-cover bg-gray-100 dark:bg-gray-700 shrink-0 border border-gray-200 dark:border-gray-600" 
                        />
                        <div>
                           <h3 className="font-bold text-gray-900 dark:text-white text-base md:text-sm">{property.name}</h3>
                           <p className="text-sm md:text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-1 font-medium">
                               <MapPin size={14} /> {property.address}
                           </p>
                        </div>
                    </div>

                    {/* Type */}
                    <div className="col-span-2 w-full md:w-auto flex flex-row md:flex-col justify-between md:justify-center border-t md:border-t-0 border-gray-50 dark:border-gray-700 pt-3 md:pt-0">
                         <span className="md:hidden text-xs text-gray-500 font-bold uppercase tracking-wider">Type</span>
                         <div className="text-right md:text-left">
                            <p className="font-bold text-gray-900 dark:text-white text-sm">{getCategory(property.type)}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{property.type}</p>
                         </div>
                    </div>

                    {/* Rent */}
                    <div className="col-span-3 w-full md:w-auto flex flex-row md:flex-col justify-between md:justify-center border-t md:border-t-0 border-gray-50 dark:border-gray-700 pt-3 md:pt-0">
                         <span className="md:hidden text-xs text-gray-500 font-bold uppercase tracking-wider">Rent</span>
                         <div className="text-right md:text-left">
                            <p className="font-bold text-gray-900 dark:text-white text-sm">{CURRENCY}{property.rentAmount.toLocaleString()}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Per {property.frequency}</p>
                         </div>
                    </div>

                    {/* Status & Actions */}
                    <div className="col-span-2 w-full md:w-auto flex justify-between md:justify-start items-center gap-2 border-t md:border-t-0 border-gray-50 dark:border-gray-700 pt-3 md:pt-0">
                         <span className="md:hidden text-xs text-gray-500 font-bold uppercase tracking-wider">Status</span>
                         <div className="flex items-center gap-4 w-full md:w-auto justify-end md:justify-start">
                             <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${getStatusColor(property.status)}`}>
                                 <span className={`w-1.5 h-1.5 rounded-full ${property.status === PropertyStatus.Occupied ? 'bg-green-500' : property.status === PropertyStatus.Vacant ? 'bg-red-500' : 'bg-orange-500'}`}></span>
                                 {property.status}
                             </span>
                             
                             <div className="flex gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                <button 
                                    onClick={() => onDeleteProperty(property.id)} 
                                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                                    title="Delete Property"
                                >
                                    <Trash2 size={16} />
                                </button>
                             </div>
                         </div>
                    </div>

                </div>
            )) : (
                <div className="p-12 text-center text-gray-500 dark:text-gray-400">
                    <Building size={48} className="mx-auto mb-3 opacity-30" />
                    <p className="font-medium">No properties found.</p>
                </div>
            )}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 rounded-xl w-full max-w-lg p-6 shadow-2xl animate-scale-in max-h-[90vh] overflow-y-auto custom-scrollbar">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Add Property</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Image Upload */}
              <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">Property Image</label>
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-1 hover:border-green-500 dark:hover:border-green-500 transition-colors cursor-pointer bg-gray-50 dark:bg-gray-700/50"
                  >
                     {formData.image ? (
                        <div className="relative h-48 w-full rounded-md overflow-hidden group">
                           <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                           <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <p className="text-white font-bold text-sm">Click to change</p>
                           </div>
                           <button 
                             type="button" 
                             onClick={(e) => {e.stopPropagation(); setFormData({...formData, image: ''})}} 
                             className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-1 rounded-full shadow-md transition-colors"
                             title="Remove Image"
                           >
                             <X size={16} />
                           </button>
                        </div>
                     ) : (
                        <div className="h-48 flex flex-col items-center justify-center text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">
                            <ImageIcon size={40} className="mb-2 opacity-50" />
                            <p className="text-sm font-bold">Click to upload property photo</p>
                            <p className="text-xs mt-1">PNG, JPG up to 5MB</p>
                        </div>
                     )}
                     <input 
                        type="file" 
                        ref={fileInputRef}
                        accept="image/*" 
                        className="hidden" 
                        onChange={handleImageUpload} 
                     />
                  </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">Property Name</label>
                <input required type="text" placeholder="e.g. 3 Bed Luxury Flat" className="w-full p-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white dark:bg-gray-700 dark:text-white text-gray-900 transition-all placeholder-gray-500" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">Address</label>
                <input required type="text" placeholder="e.g. Lekki Phase 1, Lagos" className="w-full p-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white dark:bg-gray-700 dark:text-white text-gray-900 transition-all placeholder-gray-500" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">Property Type</label>
                    <select className="w-full p-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white dark:bg-gray-700 dark:text-white text-gray-900 transition-all" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as PropertyType})}>
                      {Object.values(PropertyType).map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                 </div>
                 <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">Rent Frequency</label>
                    <select className="w-full p-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white dark:bg-gray-700 dark:text-white text-gray-900 transition-all" value={formData.frequency} onChange={e => setFormData({...formData, frequency: e.target.value as RentFrequency})}>
                      {Object.values(RentFrequency).map(f => <option key={f} value={f}>{f}</option>)}
                    </select>
                 </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">Rent Amount ({CURRENCY})</label>
                <input required type="number" className="w-full p-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white dark:bg-gray-700 dark:text-white text-gray-900 transition-all" value={formData.rentAmount} onChange={e => setFormData({...formData, rentAmount: parseInt(e.target.value)})} />
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg font-bold transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 shadow-sm shadow-green-200 dark:shadow-none font-bold transition-colors">Save Property</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Properties;
