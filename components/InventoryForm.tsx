
import React, { useState, useRef } from 'react';
import { SLocCategory, InventoryItem, HandoverSource } from '../types';
import { Calendar, Tag, Percent, Clipboard, Send, Scan, X, Camera, MapPin } from 'lucide-react';

interface InventoryFormProps {
  onSubmit: (item: Omit<InventoryItem, 'id' | 'timestamp'>) => void;
}

const InventoryForm: React.FC<InventoryFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    tanggal: new Date().toISOString().split('T')[0],
    lpn: '',
    persentase: 0,
    kategory: SLocCategory.SLOC1000,
    sumber: HandoverSource.STANDAR,
    catatan: ''
  });

  const [isScanning, setIsScanning] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.lpn || formData.persentase < 0 || formData.persentase > 100) return;
    
    onSubmit(formData);
    setFormData({
      ...formData,
      lpn: '',
      persentase: 0,
      catatan: ''
    });
  };

  const startScanner = async () => {
    try {
      setIsScanning(true);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      if ('BarcodeDetector' in window) {
        // @ts-ignore
        const barcodeDetector = new window.BarcodeDetector({
          formats: ['code_128', 'code_39', 'qr_code', 'ean_13']
        });

        const detect = async () => {
          if (!isScanning || !videoRef.current) return;
          try {
            // @ts-ignore
            const barcodes = await barcodeDetector.detect(videoRef.current);
            if (barcodes.length > 0) {
              setFormData(prev => ({ ...prev, lpn: barcodes[0].rawValue }));
              stopScanner();
            } else {
              requestAnimationFrame(detect);
            }
          } catch (e) {
            console.error("Detection error:", e);
            requestAnimationFrame(detect);
          }
        };
        requestAnimationFrame(detect);
      }
    } catch (err) {
      console.error("Camera error:", err);
      alert("Gagal mengakses kamera. Pastikan izin kamera telah diberikan.");
      setIsScanning(false);
    }
  };

  const stopScanner = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    setIsScanning(false);
  };

  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-lg animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-3 mb-8 border-b border-slate-100 pb-4">
        <div className="p-2 bg-indigo-100 rounded-lg">
          <Clipboard className="w-5 h-5 text-indigo-600" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-800">Form Serah Terima</h3>
          <p className="text-sm text-slate-500">Masukkan detail informasi barang</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Tanggal
            </label>
            <input 
              type="date" 
              required
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              value={formData.tanggal}
              onChange={e => setFormData({ ...formData, tanggal: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <Tag className="w-4 h-4" /> LPN (License Plate Number)
            </label>
            <div className="relative flex gap-2">
              <input 
                type="text" 
                placeholder="LPN123456"
                required
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                value={formData.lpn}
                onChange={e => setFormData({ ...formData, lpn: e.target.value })}
              />
              <button
                type="button"
                onClick={startScanner}
                className="px-4 bg-slate-100 border border-slate-200 rounded-lg text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-all flex items-center gap-2"
                title="Scan Barcode LPN"
              >
                <Scan className="w-5 h-5" />
                <span className="hidden sm:inline text-xs font-semibold">Scan</span>
              </button>
            </div>
          </div>
        </div>

        {/* Source Selection Section */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
            <MapPin className="w-4 h-4" /> Sumber Serah Terima
          </label>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, sumber: HandoverSource.STANDAR })}
              className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${formData.sumber === HandoverSource.STANDAR ? 'bg-indigo-50 border-indigo-600 text-indigo-700 shadow-sm' : 'bg-white border-slate-100 text-slate-400'}`}
            >
              <span className="text-sm font-bold">Standar</span>
              <span className="text-[10px] opacity-70">Handover Reguler</span>
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, sumber: HandoverSource.TUGU })}
              className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${formData.sumber === HandoverSource.TUGU ? 'bg-orange-50 border-orange-600 text-orange-700 shadow-sm' : 'bg-white border-slate-100 text-slate-400'}`}
            >
              <span className="text-sm font-bold">Tugu</span>
              <span className="text-[10px] opacity-70">Handover Tugu</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <Percent className="w-4 h-4" /> Persentase (%)
            </label>
            <div className="flex items-center gap-4">
              <input 
                type="range" 
                min="0" 
                max="100"
                className="flex-1 h-2 bg-indigo-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                value={formData.persentase}
                onChange={e => setFormData({ ...formData, persentase: parseInt(e.target.value) })}
              />
              <span className="w-12 text-center font-bold text-indigo-600">{formData.persentase}%</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              Kategory Storage Location
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, kategory: SLocCategory.SLOC1000 })}
                className={`py-3 rounded-lg border text-sm font-medium transition-all ${formData.kategory === SLocCategory.SLOC1000 ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'}`}
              >
                SLOC 1000
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, kategory: SLocCategory.SLOC1001 })}
                className={`py-3 rounded-lg border text-sm font-medium transition-all ${formData.kategory === SLocCategory.SLOC1001 ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'}`}
              >
                SLOC 1001
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Catatan Tambahan (Opsional)</label>
          <textarea 
            rows={3}
            placeholder="Tulis informasi tambahan di sini..."
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
            value={formData.catatan}
            onChange={e => setFormData({ ...formData, catatan: e.target.value })}
          />
        </div>

        <button 
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-200 active:scale-[0.98]"
        >
          <Send className="w-5 h-5" /> Simpan Data Serah Terima
        </button>
      </form>

      {/* Camera Scanner Modal */}
      {isScanning && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4">
          <div className="relative w-full max-w-lg aspect-square sm:aspect-video bg-slate-900 rounded-2xl overflow-hidden border-2 border-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.5)]">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full h-full object-cover"
            />
            {/* Scanner UI Overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-32 border-2 border-dashed border-indigo-400 opacity-50 rounded-lg" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-0.5 bg-indigo-500 shadow-[0_0_10px_#4f46e5] animate-bounce-slow" style={{ animation: 'scanLine 2s infinite linear' }} />
            </div>
            
            <button 
              onClick={stopScanner}
              className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 rounded-full text-white backdrop-blur-md transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="mt-8 text-center text-white">
            <p className="text-lg font-bold mb-2 flex items-center justify-center gap-2">
              <Camera className="w-5 h-5 text-indigo-400" /> Scanning LPN...
            </p>
            <p className="text-sm text-slate-400">Arahkan kamera ke barcode pada label barang</p>
            <p className="text-xs text-indigo-400 mt-4 italic">Tekan tanda silang untuk membatalkan</p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scanLine {
          0% { top: 35%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 65%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default InventoryForm;
