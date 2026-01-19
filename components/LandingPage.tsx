
import React, { useState } from 'react';

interface LandingPageProps {
  onLoginClick: () => void;
  onGetStartedClick: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick, onGetStartedClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-50 antialiased font-display min-h-screen flex flex-col overflow-x-hidden">
      
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
              <span className="material-symbols-outlined text-[20px]">apartment</span>
            </div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Rent Kenja</h2>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Features</a>
            <a className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Pricing</a>
            <a className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">FAQs</a>
          </nav>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={onLoginClick}
              className="hidden sm:flex h-9 items-center justify-center rounded-lg border border-primary bg-white px-4 text-sm font-bold text-primary hover:bg-green-50 dark:border-primary/50 dark:bg-slate-800 dark:text-primary dark:hover:bg-slate-800 transition-colors"
            >
              Landlord Login
            </button>
            <button 
              onClick={onGetStartedClick}
              className="flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-white shadow-sm hover:bg-primary-dark transition-colors"
            >
              Create Account
            </button>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden text-slate-600 dark:text-slate-300 ml-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
               <span className="material-symbols-outlined text-[24px]">menu</span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 space-y-4 shadow-lg absolute w-full left-0 top-16 z-50 animate-fade-in">
            <a href="#" className="block text-slate-600 dark:text-slate-300 font-medium p-2" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="#" className="block text-slate-600 dark:text-slate-300 font-medium p-2" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
            <a href="#" className="block text-slate-600 dark:text-slate-300 font-medium p-2" onClick={() => setMobileMenuOpen(false)}>FAQs</a>
            <hr className="border-slate-100 dark:border-slate-800"/>
            <button onClick={() => { onLoginClick(); setMobileMenuOpen(false); }} className="block w-full text-left text-primary font-bold p-2">Landlord Login</button>
            <button onClick={() => { onLoginClick(); setMobileMenuOpen(false); }} className="block w-full text-left text-slate-600 dark:text-slate-400 font-medium p-2">Tenant Login</button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative w-full py-12 md:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <div className="flex flex-col gap-6">
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                Stress-Free Rent Management for <span className="text-primary">Nigerian Landlords</span>
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-300 max-w-lg">
                Track payments, automate reminders, and eliminate disputes with your tenants. Join thousands of smart landlords using Rent Kenja to replace the "wahala".
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button 
                  onClick={onGetStartedClick}
                  className="flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-base font-bold text-white shadow-lg shadow-primary/25 hover:bg-primary-dark transition-all"
                >
                  Start for Free
                </button>
                <button className="flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-200 px-8 text-base font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 transition-all">
                  <span className="material-symbols-outlined text-[20px]">play_circle</span>
                  See how it works
                </button>
              </div>
              <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mt-2">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px] text-green-500">check_circle</span>
                  <span>Free plan available</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px] text-green-500">check_circle</span>
                  <span>No credit card required</span>
                </div>
              </div>
            </div>
            
            <div className="relative w-full aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden shadow-2xl bg-slate-200 dark:bg-slate-800">
              <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB_QeiL6Hn64bwNl91FCwZRw5_ktA3iQKyPJZbIbW9SewPlngDdaTz7oSYCf_yqoeSaGef0SvOTwuLQYAmZscEWvZGDrshlpzhZFqgpUfmVkqzm9c3xhIgbPcTQdoEQUoS0ef4Xlxo2xGmitKaqSLdzI5xs-2EZhuZwadOC_qktek011HOuYdoOEH20I3nP9whPDTSjZIKgXKp-FzmAp6I_POywPhYkw7eKHDA29gZtRJ6iUIrjWrzNDId03d_xR3s4XQKpSrdYXTIN")'}}></div>
              <div className="absolute bottom-6 left-6 right-6 bg-white dark:bg-slate-900 rounded-xl p-4 shadow-lg border border-slate-100 dark:border-slate-700 backdrop-blur-sm bg-opacity-95 dark:bg-opacity-95">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-3">
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Total Collection</span>
                    <span className="text-lg font-bold text-slate-900 dark:text-white">₦ 4,500,000</span>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                    <span className="material-symbols-outlined text-[20px]">trending_up</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-1 bg-slate-50 dark:bg-slate-800 rounded p-2 text-center">
                    <span className="block text-xs text-slate-500">Paid</span>
                    <span className="block font-bold text-green-600">12</span>
                  </div>
                  <div className="flex-1 bg-slate-50 dark:bg-slate-800 rounded p-2 text-center">
                    <span className="block text-xs text-slate-500">Pending</span>
                    <span className="block font-bold text-orange-500">3</span>
                  </div>
                  <div className="flex-1 bg-slate-50 dark:bg-slate-800 rounded p-2 text-center">
                    <span className="block text-xs text-slate-500">Overdue</span>
                    <span className="block font-bold text-red-500">1</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full bg-white dark:bg-slate-900 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 mb-16 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Why Smart Landlords Choose Rent Kenja
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              We replace the headache of spreadsheet management and verbal agreements with simple, automated tools tailored for the Nigerian market.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group flex flex-col gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-6 hover:border-primary/50 transition-colors">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[28px]">receipt_long</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Clear Rent Tracking</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  See exactly who has paid and who owes you at a glance. No more scrolling through bank alerts to confirm payments.
                </p>
              </div>
            </div>
            <div className="group flex flex-col gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-6 hover:border-primary/50 transition-colors">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[28px]">notifications_active</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Automated Reminders</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  The system automatically sends polite SMS and email reminders to tenants before rent is due, improving on-time payments.
                </p>
              </div>
            </div>
            <div className="group flex flex-col gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-6 hover:border-primary/50 transition-colors">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[28px]">verified_user</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Digital Receipts & Records</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Generate professional digital receipts instantly. Maintain a solid paper trail for legal safety and peace of mind.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="w-full py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">How It Works</h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">Get set up in less than 5 minutes.</p>
          </div>
          <div className="relative">
            <div className="absolute left-[19px] top-4 h-[calc(100%-32px)] w-0.5 bg-slate-200 dark:bg-slate-800 md:hidden"></div>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="relative flex flex-row md:flex-col gap-6 items-start md:items-center text-left md:text-center">
                <div className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-md ring-4 ring-white dark:ring-background-dark">
                  <span className="material-symbols-outlined text-[20px]">person_add</span>
                </div>
                <div className="flex flex-col gap-2 pt-1 md:pt-0">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">1. Sign Up & Verify</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Create your secure landlord account. We verify all users to ensure safety and trust within the platform.</p>
                </div>
              </div>
              <div className="relative flex flex-row md:flex-col gap-6 items-start md:items-center text-left md:text-center">
                <div className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-md ring-4 ring-white dark:ring-background-dark">
                  <span className="material-symbols-outlined text-[20px]">add_home_work</span>
                </div>
                <div className="hidden md:block absolute top-5 right-1/2 w-full h-0.5 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 -z-10"></div>
                <div className="flex flex-col gap-2 pt-1 md:pt-0">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">2. Add Your Properties</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">List your apartments, set rent amounts, due dates, and any service charges applicable.</p>
                </div>
              </div>
              <div className="relative flex flex-row md:flex-col gap-6 items-start md:items-center text-left md:text-center">
                <div className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-md ring-4 ring-white dark:ring-background-dark">
                  <span className="material-symbols-outlined text-[20px]">send_to_mobile</span>
                </div>
                <div className="hidden md:block absolute top-5 right-1/2 w-full h-0.5 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 -z-10"></div>
                <div className="flex flex-col gap-2 pt-1 md:pt-0">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">3. Invite Your Tenants</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Send invites via SMS or WhatsApp. Once they join, rent tracking becomes automatic.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full bg-white dark:bg-slate-900 py-16 md:py-24 border-t border-slate-100 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-center mb-16">
            Trusted by Landlords across Nigeria
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex flex-col gap-4 p-6 rounded-2xl bg-background-light dark:bg-background-dark border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-1 text-yellow-500">
                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 italic">"Since using Rent Kenja, I haven't argued about 'balance carried forward' once. The system is just clear for everyone."</p>
              <div className="mt-auto flex items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden bg-cover bg-center" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDYpk6NLddQjKuy007-Ifu2oEcgOXaNBjxYawMCMBO7DxahNksEWb1-_q8fYxSSAPSFaMwBRsdTU8YJExjlNXVfNzX7VWHu3Sf_7UVJTo0zcA6JAzZKPBw_P8y8aw9u7cFgqdNxLgoJJB5FW4VX_9-uhV2WRj5wG5doX2wt5s5kisGMyFxXxZOkGScjrbtKqq8bQVFXP8stmSbSL_VyoPWkpKVLM79hK2lWAR_DCRMas4Fyts1fIyNsiS00oUbZOHGmge9oy9agyiik')"}}></div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Chidi O.</h4>
                  <p className="text-xs text-slate-500">Landlord in Lagos</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4 p-6 rounded-2xl bg-background-light dark:bg-background-dark border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-1 text-yellow-500">
                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 italic">"The automated reminders are a lifesaver. My tenants actually pay on time now because they get the SMS alert 3 days before."</p>
              <div className="mt-auto flex items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden bg-cover bg-center" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCeq0wbq8Mo4qsQUFULWhyrfTLIWVErMkwkd_cHyR5oaan6GhGVH0Q2Y0-5uqWQPyApHl4zs-u1HhQEJhRtLJ7T-tegrJ-IwHV1cGjDL7NJdF5SwPJ7hKWY6CFdGSAGNTAFrQFLcwsOzliXzKBDXIkPuMQRP2cXQNVW5ln9mW6dQAnhsx0dYsTeYdHE6NlLUR5eHPXgvbdc_zvswfUOfFkApgTNUEve9vLC4dhBAzVJQCNnllmg2If1Ea-79JuKjCzLr76uaJukTw3_')"}}></div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Amina Y.</h4>
                  <p className="text-xs text-slate-500">Landlord in Abuja</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4 p-6 rounded-2xl bg-background-light dark:bg-background-dark border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-1 text-yellow-500">
                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                <span className="material-symbols-outlined text-[20px] fill-current">star</span>
                <span className="material-symbols-outlined text-[20px] fill-current">star_half</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 italic">"I manage 4 properties remotely from Canada. This app gives me the transparency I need without bothering my family back home."</p>
              <div className="mt-auto flex items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden bg-cover bg-center" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB2i7cx1VuXq7AGBC7U27YsLlrHASU-iCpmp8vEuhugMOVRQ2XyPe3duYOmQ5idtW4WoZ8az-7vtruZD4ne04rcRX946UoevrE6TkEXP00d2WAMa0HXjJj_9bYDq2_sS_WY6mxL6JERIAO7cFcUKgwCEgZwizoCpLd5YZXf-CuCkI2cxRvT3qIJSedj28vcJ8zWkmDSCVpCv2fXQRl-tUpNknKfJWMVD825lZfi6IZz8oaajQsnMuo9zdZoBlJuAROXuK8ZNd1F_QK6')"}}></div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Tunde B.</h4>
                  <p className="text-xs text-slate-500">Diaspora Investor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 bg-primary dark:bg-primary-dark/80">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to stop chasing rent?</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">Join Rent Kenja today and experience the peace of mind that comes with professional property management.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={onGetStartedClick}
              className="bg-white text-primary hover:bg-slate-50 font-bold py-3 px-8 rounded-lg shadow-lg transition-colors"
            >
              Create Free Account
            </button>
            <button className="bg-transparent border border-white text-white hover:bg-white/10 font-bold py-3 px-8 rounded-lg transition-colors">
              Talk to Sales
            </button>
          </div>
          <p className="mt-6 text-sm text-white/70 flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[16px]">lock</span>
            Your data is encrypted and secure.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark pt-16 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-white">
                  <span className="material-symbols-outlined text-[16px]">apartment</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Rent Kenja</h2>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Empowering Nigerian landlords with tools to manage properties efficiently and transparently.
              </p>
              <div className="flex gap-4 mt-2">
                <a className="text-slate-400 hover:text-primary transition-colors" href="#"><span className="sr-only">Twitter</span><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg></a>
                <a className="text-slate-400 hover:text-primary transition-colors" href="#"><span className="sr-only">LinkedIn</span><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path clip-rule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" fill-rule="evenodd"></path></svg></a>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Product</h3>
              <ul className="flex flex-col gap-3 text-sm text-slate-500 dark:text-slate-400">
                <li><a className="hover:text-primary transition-colors" href="#">Features</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Pricing</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Testimonials</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Legal</h3>
              <ul className="flex flex-col gap-3 text-sm text-slate-500 dark:text-slate-400">
                <li><a className="hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Terms of Service</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Cookie Policy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Stay Updated</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Get the latest property management tips.</p>
              <div className="flex gap-2">
                <input 
                  className="w-full rounded-lg border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  placeholder="Enter your email" 
                  type="email"
                />
                <button className="rounded-lg bg-primary px-3 py-2 text-white hover:bg-primary-dark transition-colors">
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-800 pt-8 text-center text-sm text-slate-400">
            <p>© 2024 Rent Kenja. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
