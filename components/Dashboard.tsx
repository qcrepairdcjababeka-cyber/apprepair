
import React from 'react';
import { InventoryItem, SLocCategory, HandoverSource } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Package, CheckCircle2, AlertCircle, Layers, Building2 } from 'lucide-react';

interface DashboardProps {
  items: InventoryItem[];
}

const Dashboard: React.FC<DashboardProps> = ({ items }) => {
  const totalItems = items.length;
  const sloc1000 = items.filter(i => i.kategory === SLocCategory.SLOC1000);
  const sloc1001 = items.filter(i => i.kategory === SLocCategory.SLOC1001);
  const tuguItems = items.filter(i => i.sumber === HandoverSource.TUGU);
  
  const avgPercentage = items.length > 0 
    ? Math.round(items.reduce((acc, curr) => acc + curr.persentase, 0) / items.length) 
    : 0;

  const chartData = [
    { name: 'SLOC 1000', value: sloc1000.length },
    { name: 'SLOC 1001', value: sloc1001.length }
  ];

  const COLORS = ['#4f46e5', '#8b5cf6'];

  const recentItems = [...items].sort((a, b) => b.timestamp - a.timestamp).slice(0, 5);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={<Package className="text-blue-600" />} 
          label="Total Handover" 
          value={totalItems} 
          subtext="Total semua kategori"
        />
        <StatCard 
          icon={<Building2 className="text-orange-600" />} 
          label="Handover Tugu" 
          value={tuguItems.length} 
          subtext="Data Tugu khusus"
          highlight="orange"
        />
        <StatCard 
          icon={<Layers className="text-indigo-600" />} 
          label="Good Stock (1000)" 
          value={sloc1000.length} 
          subtext="SLOC 1000 Items"
        />
        <StatCard 
          icon={<CheckCircle2 className="text-green-600" />} 
          label="Avg. Progress" 
          value={`${avgPercentage}%`} 
          subtext="Overall efficiency"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Distribution Chart */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-slate-800 font-semibold mb-6">Distribusi Kategori SLoc</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <h3 className="text-slate-800 font-semibold mb-6">Aktivitas Terbaru</h3>
          <div className="space-y-4 flex-1">
            {recentItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${item.sumber === HandoverSource.TUGU ? 'bg-orange-500' : 'bg-indigo-500'}`} />
                  <div>
                    <p className="text-sm font-medium text-slate-800 flex items-center gap-2">
                      {item.lpn}
                      {item.sumber === HandoverSource.TUGU && <span className="text-[10px] bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded uppercase">Tugu</span>}
                    </p>
                    <p className="text-xs text-slate-500">{item.tanggal} • {item.kategory}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${item.persentase === 100 ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {item.persentase}%
                  </span>
                </div>
              </div>
            ))}
            {recentItems.length === 0 && (
              <div className="flex flex-col items-center justify-center py-10 text-slate-400">
                <AlertCircle className="w-10 h-10 mb-2 opacity-20" />
                <p>Belum ada aktivitas</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  subtext: string;
  highlight?: 'blue' | 'indigo' | 'orange' | 'purple' | 'green';
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, subtext, highlight }) => {
  const getHighlightClass = () => {
    switch (highlight) {
      case 'orange': return 'border-orange-200 bg-orange-50/10';
      default: return 'border-slate-200';
    }
  };

  return (
    <div className={`bg-white p-6 rounded-xl border shadow-sm ${getHighlightClass()}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
          <h4 className={`text-2xl font-bold ${highlight === 'orange' ? 'text-orange-700' : 'text-slate-900'}`}>{value}</h4>
          <p className="text-xs text-slate-400 mt-2">{subtext}</p>
        </div>
        <div className={`p-3 rounded-lg ${highlight === 'orange' ? 'bg-orange-50' : 'bg-slate-50'}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
