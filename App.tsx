
import React, { useState, useEffect } from 'react';
import { Layout, Plus, ClipboardList, BarChart3, Search, Building2 } from 'lucide-react';
import { InventoryItem, SLocCategory, HandoverSource } from './types';
import Dashboard from './components/Dashboard';
import InventoryForm from './components/InventoryForm';
import InventoryList from './components/InventoryList';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'list' | 'tugu' | 'add'>('dashboard');
  const [searchTerm, setSearchTerm] = useState('');

  // Load initial data
  useEffect(() => {
    const saved = localStorage.getItem('inventory_data');
    if (saved) {
      setItems(JSON.parse(saved));
    } else {
      // Mock data for initial view
      const mockData: InventoryItem[] = [
        { id: '1', tanggal: '2024-05-20', lpn: 'LPN001293', persentase: 95, kategory: SLocCategory.SLOC1000, sumber: HandoverSource.STANDAR, timestamp: Date.now() - 100000 },
        { id: '2', tanggal: '2024-05-20', lpn: 'LPN001294', persentase: 100, kategory: SLocCategory.SLOC1001, sumber: HandoverSource.TUGU, timestamp: Date.now() - 50000 },
        { id: '3', tanggal: '2024-05-21', lpn: 'LPN001295', persentase: 45, kategory: SLocCategory.SLOC1000, sumber: HandoverSource.STANDAR, timestamp: Date.now() },
        { id: '4', tanggal: '2024-05-22', lpn: 'LPN001296', persentase: 80, kategory: SLocCategory.SLOC1000, sumber: HandoverSource.TUGU, timestamp: Date.now() - 20000 },
      ];
      setItems(mockData);
      localStorage.setItem('inventory_data', JSON.stringify(mockData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('inventory_data', JSON.stringify(items));
  }, [items]);

  const addItem = (item: Omit<InventoryItem, 'id' | 'timestamp'>) => {
    const newItem: InventoryItem = {
      ...item,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now()
    };
    setItems(prev => [newItem, ...prev]);
    setActiveTab(newItem.sumber === HandoverSource.TUGU ? 'tugu' : 'list');
  };

  const deleteItem = (id: string) => {
    if (window.confirm('Hapus item ini?')) {
      setItems(prev => prev.filter(i => i.id !== id));
    }
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.lpn.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.kategory.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === 'tugu') {
      return matchesSearch && item.sumber === HandoverSource.TUGU;
    }
    return matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Sidebar - Desktop */}
      <aside className="w-full md:w-64 bg-indigo-900 text-white flex-shrink-0 flex flex-col">
        <div className="p-6">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Layout className="w-6 h-6 text-indigo-300" />
            SLoc Master
          </h1>
          <p className="text-xs text-indigo-300 mt-1 uppercase tracking-wider">Inventory Handover</p>
        </div>

        <nav className="flex-1 mt-4">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-6 py-4 transition-colors ${activeTab === 'dashboard' ? 'bg-indigo-800 border-l-4 border-indigo-400' : 'hover:bg-indigo-800/50'}`}
          >
            <BarChart3 className="w-5 h-5" />
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('list')}
            className={`w-full flex items-center gap-3 px-6 py-4 transition-colors ${activeTab === 'list' ? 'bg-indigo-800 border-l-4 border-indigo-400' : 'hover:bg-indigo-800/50'}`}
          >
            <ClipboardList className="w-5 h-5" />
            Daftar Serah Terima
          </button>
          <button 
            onClick={() => setActiveTab('tugu')}
            className={`w-full flex items-center gap-3 px-6 py-4 transition-colors ${activeTab === 'tugu' ? 'bg-orange-800 border-l-4 border-orange-400' : 'hover:bg-indigo-800/50'}`}
          >
            <Building2 className="w-5 h-5" />
            Data Serah Terima Tugu
          </button>
          <button 
            onClick={() => setActiveTab('add')}
            className={`w-full flex items-center gap-3 px-6 py-4 transition-colors ${activeTab === 'add' ? 'bg-indigo-800 border-l-4 border-indigo-400' : 'hover:bg-indigo-800/50'}`}
          >
            <Plus className="w-5 h-5" />
            Input Data Baru
          </button>
        </nav>

        <div className="p-4 bg-indigo-950 mt-auto">
          <AIAssistant data={items} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h2 className="text-lg font-semibold text-slate-800">
            {activeTab === 'dashboard' && 'Ringkasan Inventaris'}
            {activeTab === 'list' && 'Riwayat Serah Terima (Semua)'}
            {activeTab === 'tugu' && 'Data Serah Terima Tugu'}
            {activeTab === 'add' && 'Pencatatan Baru'}
          </h2>
          
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Cari LPN atau SLoc..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-transparent rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm w-full transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          {activeTab === 'dashboard' && (
            <Dashboard items={items} />
          )}
          
          {(activeTab === 'list' || activeTab === 'tugu') && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in duration-300">
              <InventoryList items={filteredItems} onDelete={deleteItem} />
            </div>
          )}

          {activeTab === 'add' && (
            <div className="max-w-2xl mx-auto">
              <InventoryForm onSubmit={addItem} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
