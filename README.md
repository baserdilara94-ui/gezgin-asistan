# 🚀 GezginAsistan - Akıllı Rota ve Seyahat Planlayıcı

GezginAsistan, kullanıcı tercihlerine (şehir, bütçe, tempo, ilgi alanları, yol arkadaşı ve ulaşım tercihleri) göre yapay zeka destekli, lojistik olarak optimize edilmiş, alternatifli seyahat güzergahları sunan modern bir seyahat rehberi ve rota planlayıcı uygulamasıdır.

## ✨ Özellikler

- **🗺️ Akıllı Rota & Alternatif Güzergahlar:** Her seyahat için 3 farklı konseptte (Klasik, Kültür/Gurme, Alternatif Kaçış) optimize edilmiş gezi rotaları.
- **📍 İnteraktif Harita:** Google Maps ve SVG tabanlı dinamik rota görselleştirme, durak adımları ve koordinat odaklama.
- **🤖 Yapay Zeka Seyahat Asistanı:** Google Gemini AI entegrasyonu ile interaktif sohbet, rota özelleştirme ve anlık öneriler.
- **⏱️ Ayrıntılı Zaman Çizelgesi (Itinerary):** Her durak için tahmini süre, maliyet, en iyi ziyaret saati, toplu taşıma hatları ve alternatif yeme-içme mekanları.
- **🎓 Öğrenci & Bütçe Dostu:** Müzekart ve öğrenci indirimleri odaklı ekonomik gezi ipuçları.
- **📱 Responsive & Modern Arayüz:** Tailwind CSS, Lucide ikonları ve Motion animasyonları ile akıcı kullanıcı deneyimi.

---

## 🛠️ Kurulum ve Çalıştırma

### 1. Bağımlılıkları Yükleyin

```bash
npm install
```

### 2. Ortam Değişkenlerini Ayarlayın (İsteğe Bağlı)

`.env` dosyanızı oluşturup Google Gemini ve Google Maps anahtarlarınızı ekleyebilirsiniz:

```env
GEMINI_API_KEY=your_gemini_api_key_here
VITE_GOOGLE_MAPS_PLATFORM_KEY=your_google_maps_key_here
PORT=3001
```

*(Not: API anahtarı girilmediğinde sistem otomatik olarak kapsamlı yerleşik seyahat planları ve simüle harita ile sorunsuz çalışmaya devam eder).*

### 3. Uygulamayı Başlatın

**Geliştirici Arayüzü (Vite):**
```bash
npm run dev
```

**Arka Plan API Sunucusu:**
```bash
npm run server
```

---

## 🏗️ Kullanılan Teknolojiler

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Motion, Lucide Icons, `@vis.gl/react-google-maps`
- **Backend:** Node.js, Express, `@google/genai` (Google Gemini 2.5 Flash)
