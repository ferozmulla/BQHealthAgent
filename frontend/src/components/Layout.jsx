import React from 'react';

export function Layout({ activeTab, onTabChange, children }) {
  const navItems = [
    { id: 'compute', label: 'Compute Health' },
    { id: 'storage', label: 'Storage Health' },
    { id: 'jobs', label: 'Jobs Health' },
    { id: 'cuds', label: 'CUDs Health' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface font-sans">
      {/* Top Navigation Bar */}
      <header className="bg-surface border-b border-outline-variant flex justify-between items-center w-full px-6 lg:px-12 h-16 sticky top-0 z-50">
        <div className="flex items-center gap-8 h-full">
          <h1 className="text-xl font-bold text-primary tracking-tight flex items-center">
            <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"></path>
            </svg>
            BigQuery Health Agent
          </h1>
          <nav className="hidden md:flex gap-6 h-full items-center">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`pb-2 pt-2 h-full flex items-center font-semibold transition-all ${
                    isActive
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-all p-2 rounded-full">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-all p-2 rounded-full">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <div className="w-8 h-8 rounded-full border border-outline-variant bg-surface-container-highest flex items-center justify-center text-xs font-bold text-primary ml-2">
            BQ
          </div>
        </div>
      </header>

      {/* Main Stage Area */}
      <div className="flex flex-1">
        <main className="flex-1 p-6 lg:p-12 flex flex-col gap-8 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
