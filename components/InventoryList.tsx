
import React from 'react';
import { InventoryItem, SLocCategory, HandoverSource } from '../types';
import { Trash2, AlertCircle, Building2, MapPin } from 'lucide-react';

interface InventoryListProps {
  items: InventoryItem[];
  onDelete: (id: string) => void;
}

const InventoryList: React.FC<InventoryListProps> = ({ items, onDelete }) => {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400">
        <AlertCircle className="w-16 h-16 mb-4 opacity-10" />
        <h3 className="text-lg font-medium">Tidak ada data ditemukan</h3>
        <p className="text-sm">Silakan tambahkan data serah terima baru atau gunakan kata kunci lain.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Tanggal</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">LPN</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Sumber</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Kategory</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Persentase</th>
            <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                {item.tanggal}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-800">{item.lpn}</span>
                  {item.catatan && <span className="text-xs text-slate-400 truncate max-w-[150px]">{item.catatan}</span>}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${item.sumber === HandoverSource.TUGU ? 'bg-orange-100 text-orange-800' : 'bg-slate-100 text-slate-600'}`}>
                  {item.sumber === HandoverSource.TUGU ? <Building2 className="w-3 h-3" /> : <MapPin className="w-3 h-3" />}
                  {item.sumber || HandoverSource.STANDAR}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${item.kategory === SLocCategory.SLOC1000 ? 'bg-indigo-100 text-indigo-800' : 'bg-purple-100 text-purple-800'}`}>
                  {item.kategory}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="w-full bg-slate-100 rounded-full h-2 max-w-[100px] inline-block mr-2">
                  <div 
                    className={`h-2 rounded-full ${item.persentase === 100 ? 'bg-green-500' : item.persentase > 50 ? 'bg-indigo-500' : 'bg-amber-500'}`} 
                    style={{ width: `${item.persentase}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-slate-700">{item.persentase}%</span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right">
                <button 
                  onClick={() => onDelete(item.id)}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryList;
