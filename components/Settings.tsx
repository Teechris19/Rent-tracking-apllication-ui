import React, { useState, useRef } from 'react';
import { Camera, Trash2, Moon, Sun, Shield, Upload } from 'lucide-react';

// Black and white cartoon avatars
const CARTOON_AVATARS = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&grayscale=true&backgroundColor=transparent",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka&grayscale=true&backgroundColor=transparent",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Milo&grayscale=true&backgroundColor=transparent",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Loma&grayscale=true&backgroundColor=transparent",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Tinker&grayscale=true&backgroundColor=transparent",
];

interface SettingsProps {
  isDarkMode: boolean;
  onToggleTheme: (isDark: boolean) => void;
}

const Settings: React.FC<SettingsProps> = ({ isDarkMode, onToggleTheme }) => {
  const [profileImage, setProfileImage] = useState("https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&grayscale=true&backgroundColor=transparent");
  const [showAvatarSelector, setShowAvatarSelector] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    firstName: 'Chinedu',
    lastName: 'Okafor',
    email: 'chinedu.okafor@example.com',
    phone: '803 123 4567',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [preferences, setPreferences] = useState({
    emailNotifs: true,
    smsAlerts: false,
    currency: 'NGN',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePreferenceChange = (field: string, value: any) => {
    setPreferences(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
        setShowAvatarSelector(false);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-10 animate-fade-in space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Account Settings</h1>
        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 font-medium">Manage your personal information and preferences.</p>
      </div>

      {/* Personal Information Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Personal Information</h2>
        <p className="text-gray-500 dark:text-gray-400 text-xs mb-6 font-medium">Update your photo and personal details here.</p>

        {/* Profile Photo Section */}
        <div className="flex items-center gap-6 mb-8">
          <div className="relative group">
            <img 
              src={profileImage} 
              alt="Profile" 
              className="w-20 h-20 rounded-full border-2 border-green-100 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 object-cover"
            />
            {showAvatarSelector && (
              <div className="absolute top-full mt-2 left-0 bg-white dark:bg-gray-900 p-4 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 z-10 w-80">
                <p className="text-xs font-bold text-gray-700 dark:text-gray-300 mb-3">Choose Avatar or Upload</p>
                
                <div className="flex gap-2 overflow-x-auto pb-3 custom-scrollbar">
                   {CARTOON_AVATARS.map((avatar, idx) => (
                     <button 
                       key={idx}
                       onClick={() => { setProfileImage(avatar); setShowAvatarSelector(false); }}
                       className="w-12 h-12 rounded-full border border-gray-200 dark:border-gray-600 hover:border-green-500 hover:scale-110 transition-all shrink-0 bg-gray-50 dark:bg-gray-700"
                     >
                        <img src={avatar} alt={`Avatar ${idx}`} className="w-full h-full" />
                     </button>
                   ))}
                </div>
                
                <div className="pt-3 border-t border-gray-200 dark:border-gray-700 mt-1">
                   <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full flex items-center justify-center gap-2 py-2 text-xs font-bold text-green-700 bg-green-50 dark:bg-green-900/30 dark:text-green-400 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors"
                   >
                      <Upload size={14} /> Upload from Device
                   </button>
                   <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileUpload} 
                      accept="image/*" 
                      className="hidden" 
                   />
                </div>
              </div>
            )}
          </div>
          <div className="space-x-3">
             <button 
               onClick={() => setShowAvatarSelector(!showAvatarSelector)}
               className="px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 text-sm font-bold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
             >
               Change Photo
             </button>
             <button 
               onClick={() => setProfileImage("https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&grayscale=true&backgroundColor=transparent")}
               className="text-red-600 text-sm font-bold hover:text-red-700 transition-colors"
             >
               Remove
             </button>
             <p className="text-[10px] text-gray-500 mt-2 font-medium">Recommended: Square JPG, PNG, or GIF.</p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
           <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">First Name</label>
              <input 
                type="text" 
                value={formData.firstName} 
                onChange={e => handleInputChange('firstName', e.target.value)}
                className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              />
           </div>
           <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">Last Name</label>
              <input 
                type="text" 
                value={formData.lastName} 
                onChange={e => handleInputChange('lastName', e.target.value)}
                className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              />
           </div>
           <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">Email Address</label>
              <div className="relative">
                 <input 
                   type="email" 
                   value={formData.email} 
                   onChange={e => handleInputChange('email', e.target.value)}
                   className="w-full pl-10 p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                 />
                 <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                 </div>
              </div>
           </div>
           <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">Phone Number</label>
              <div className="flex">
                 <div className="flex items-center gap-2 px-3 bg-gray-100 dark:bg-gray-600 border border-gray-300 dark:border-gray-500 border-r-0 rounded-l-lg">
                    <img src="https://flagcdn.com/w20/ng.png" alt="NG" className="w-5" />
                    <span className="text-sm text-gray-700 dark:text-gray-300 font-bold">+234</span>
                 </div>
                 <input 
                   type="text" 
                   value={formData.phone} 
                   onChange={e => handleInputChange('phone', e.target.value)}
                   className="flex-1 p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-r-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                 />
              </div>
           </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
           <button className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400 font-bold hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">Cancel</button>
           <button className="px-4 py-2 bg-green-600 text-white text-sm font-bold rounded-lg hover:bg-green-700 transition-colors shadow-sm shadow-green-200">Save Changes</button>
        </div>
      </div>

      {/* Preferences Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
         <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Preferences</h2>
         <p className="text-gray-500 dark:text-gray-400 text-xs mb-6 font-medium">Manage notification settings and regional formats.</p>

         <div className="space-y-6">
            <div className="flex items-center justify-between">
               <div>
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-200">Email Notifications</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Receive emails about rent due dates.</p>
               </div>
               <button 
                  onClick={() => handlePreferenceChange('emailNotifs', !preferences.emailNotifs)}
                  className={`w-11 h-6 rounded-full relative transition-colors ${preferences.emailNotifs ? 'bg-green-600' : 'bg-gray-200 dark:bg-gray-600'}`}
               >
                  <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${preferences.emailNotifs ? 'translate-x-5' : 'translate-x-0'}`}></span>
               </button>
            </div>
            
            <div className="flex items-center justify-between">
               <div>
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-200">SMS Alerts</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Get instant SMS alerts on your mobile phone.</p>
               </div>
               <button 
                  onClick={() => handlePreferenceChange('smsAlerts', !preferences.smsAlerts)}
                  className={`w-11 h-6 rounded-full relative transition-colors ${preferences.smsAlerts ? 'bg-green-600' : 'bg-gray-200 dark:bg-gray-600'}`}
               >
                  <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${preferences.smsAlerts ? 'translate-x-5' : 'translate-x-0'}`}></span>
               </button>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div>
                   <p className="text-sm font-bold text-gray-800 dark:text-gray-200">Appearance</p>
                   <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Customize how Rent Kenja looks on your device.</p>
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

            <div>
               <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">Default Currency</label>
               <select 
                  value={preferences.currency}
                  onChange={e => handlePreferenceChange('currency', e.target.value)}
                  className="w-full md:w-1/2 p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
               >
                  <option value="NGN">Nigerian Naira (₦)</option>
                  <option value="USD">US Dollar ($)</option>
                  <option value="GBP">British Pound (£)</option>
               </select>
            </div>
         </div>
      </div>

      {/* Security Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
         <div className="flex items-center gap-2 mb-1">
            <Shield size={18} className="text-blue-600" />
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Security</h2>
         </div>
         <p className="text-gray-500 dark:text-gray-400 text-xs mb-6 ml-6 pl-0.5 font-medium">Manage your password and account security.</p>

         <div className="space-y-4">
             <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">Current Password</label>
                <input 
                  type="password" 
                  value={formData.currentPassword}
                  onChange={e => handleInputChange('currentPassword', e.target.value)}
                  placeholder="••••••••"
                  className="w-full md:w-1/2 p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                />
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">New Password</label>
                    <input 
                      type="password" 
                      value={formData.newPassword}
                      onChange={e => handleInputChange('newPassword', e.target.value)}
                      placeholder="Min. 8 characters"
                      className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">Confirm New Password</label>
                    <input 
                      type="password" 
                      value={formData.confirmPassword}
                      onChange={e => handleInputChange('confirmPassword', e.target.value)}
                      placeholder="Confirm new password"
                      className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                    />
                </div>
             </div>
             
             <div className="pt-2">
                <button className="px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-sm font-bold rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors border border-blue-100 dark:border-blue-900/30">Update Password</button>
             </div>
         </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-900/30 p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                 <h3 className="text-sm font-bold text-red-700 dark:text-red-400">Danger Zone</h3>
                 <p className="text-xs text-red-600 dark:text-red-300 mt-1 font-medium">Once you delete your account, there is no going back. Please be certain.</p>
              </div>
              <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm font-bold rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                 Delete Account
              </button>
          </div>
      </div>
    </div>
  );
};

export default Settings;