
export enum SLocCategory {
  SLOC1000 = 'SLOC 1000',
  SLOC1001 = 'SLOC 1001'
}

export enum HandoverSource {
  STANDAR = 'Standar',
  TUGU = 'Tugu'
}

export interface InventoryItem {
  id: string;
  tanggal: string;
  lpn: string;
  persentase: number;
  kategory: SLocCategory;
  sumber: HandoverSource;
  catatan?: string;
  timestamp: number;
}

export interface HandoverStats {
  totalItems: number;
  sloc1000Count: number;
  sloc1001Count: number;
  avgPercentage: number;
}
