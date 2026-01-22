
import { GoogleGenAI } from "@google/genai";
import { InventoryItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeHandoverData(data: InventoryItem[]) {
  if (data.length === 0) return "Belum ada data untuk dianalisis.";

  const dataSummary = data.map(item => 
    `Tanggal: ${item.tanggal}, LPN: ${item.lpn}, Persentase: ${item.persentase}%, SLoc: ${item.kategory}, Sumber: ${item.sumber || 'Standar'}`
  ).join("\n");

  const prompt = `
    Analisis data serah terima barang inventory berikut:
    ${dataSummary}
    
    Berikan ringkasan eksekutif singkat dalam Bahasa Indonesia:
    1. Tren penyelesaian (persentase).
    2. Perbandingan aktivitas antara SLOC 1000 dan SLOC 1001.
    3. Perbandingan antara Serah Terima Standar dan Serah Terima Tugu.
    4. Rekomendasi operasional jika ada LPN dengan persentase rendah.
    
    Format respon dengan poin-poin yang jelas dan profesional.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });
    return response.text || "Gagal mendapatkan analisis AI.";
  } catch (error) {
    console.error("Gemini analysis error:", error);
    return "Terjadi kesalahan saat menghubungi asisten AI.";
  }
}
