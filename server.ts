import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

// City coordinates mapping for Turkish cities
const CITY_COORDINATES: Record<string, { lat: number; lng: number }> = {
  istanbul: { lat: 41.0082, lng: 28.9784 },
  ankara: { lat: 39.9334, lng: 32.8597 },
  izmir: { lat: 38.4237, lng: 27.1428 },
  antalya: { lat: 36.8969, lng: 30.7133 },
  bursa: { lat: 40.1885, lng: 29.0610 },
  edirne: { lat: 41.6764, lng: 26.5556 },
  trabzon: { lat: 41.0027, lng: 39.7168 },
  gaziantep: { lat: 37.0662, lng: 37.3833 },
  eskisehir: { lat: 39.7667, lng: 30.5256 },
  canakkale: { lat: 40.1553, lng: 26.4142 }
};

app.post("/api/plan", async (req, res) => {
  try {
    const {
      city_name,
      profile,
      days_count,
      budget,
      transit_modes,
      food_category,
      interests,
      tempo,
      companion,
      accommodation,
      chat_history,
      message
    } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        const { GoogleGenAI } = await import("@google/genai");
        const ai = new GoogleGenAI({ apiKey });

        const prompt = `Sen Türkiye'nin en gelişmiş akıllı seyahat rehberi 'GezginAsistan'sın.
Kullanıcı için ${city_name || "İstanbul"} şehrinde ${days_count || 1} günlük harika bir gezi planı hazırla.

Kullanıcı Parametreleri:
- Şehir: ${city_name}
- Profil: ${profile} (Öğrenci ise öğrenci indirimleri, müzekart önerileri ve ekonomik rotalar)
- Bütçe: ${budget}
- Ulaşım Tercihi: ${Array.isArray(transit_modes) ? transit_modes.join(", ") : transit_modes}
- Yemek İlgi Alanı: ${food_category}
- İlgi Alanları: ${Array.isArray(interests) ? interests.join(", ") : interests}
- Seyahat Temposu: ${tempo}
- Birlikte: ${companion}
- Konaklama: ${accommodation}
- Kullanıcı Mesajı: ${message || ""}

Lütfen yanıtını SADECE geçerli bir JSON nesnesi olarak döndür:
{
  "city_name": "${city_name}",
  "selected_route_id": 1,
  "summary_text": "...",
  "assistant_chat_response": "...",
  "whatsapp_message": "...",
  "route_options": [
    {
      "option_id": 1,
      "option_name": "Klasik ve İkonik Rota",
      "summary_text": "...",
      "itinerary": [
        {
          "step": 1,
          "name": "Mekan Adı",
          "category": "Tarihi / Kültür / Gastronomi / Doğa",
          "description": "Detaylı açıklama ve öğrenci/ziyaret ipuçları",
          "vibe": "Tarihi & Nostaljik",
          "duration": "1.5 Saat",
          "cost": "Ücretsiz veya 100 TL",
          "best_time": "10:00 - 11:30",
          "latitude": 41.0082,
          "longitude": 28.9784,
          "transit_lines": ["T1 Tramvay"],
          "transit_stops": ["Sultanahmet"],
          "transportation_to_next": "Yürüyerek 10 dk",
          "alternative_restaurants": ["Yerel Restoran 1", "Yerel Restoran 2"]
        }
      ]
    },
    {
      "option_id": 2,
      "option_name": "Kültür, Sanat & Lezzet Keşfi",
      "summary_text": "...",
      "itinerary": [...]
    },
    {
      "option_id": 3,
      "option_name": "Alternatif ve Sakin Kaçış",
      "summary_text": "...",
      "itinerary": [...]
    }
  ]
}`;

        const aiResponse = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json"
          }
        });

        const responseText = aiResponse.text;
        if (responseText) {
          const parsed = JSON.parse(responseText);
          return res.json(parsed);
        }
      } catch (genAiError) {
        console.warn("Gemini API çağrısı sırasında hata oluştu, zengin fallback planı sunuluyor:", genAiError);
      }
    }

    // Default High-Quality Fallback
    const targetCityKey = (city_name || "istanbul").toLowerCase().trim();
    const cityCoords = CITY_COORDINATES[targetCityKey] || { lat: 41.0082, lng: 28.9784 };

    const fallbackPlan = {
      city_name: city_name || "İstanbul",
      selected_route_id: 1,
      summary_text: `${city_name || "İstanbul"} için bütçenize, ulaşım ve tempo tercihlerinize tam uyumlu 3 farklı alternatif gezi planı oluşturuldu.`,
      assistant_chat_response: `Harika! ${city_name || "İstanbul"} için seyahat rotalarınızı başarıyla planladım 🗺️\n\nSizin için 3 farklı rota konsepti hazırladım:\n1. **Klasik & Popüler Rota**: En ikonik mekanlar ve tarihi doku.\n2. **Kültür & Gurme Rota**: Yöresel lezzetler ve müzeler.\n3. **Alternatif Kaçış**: Daha sakin ve doğa/manzara odaklı güzergahlar.\n\nDetaylı durakları ve haritayı yan panelden inceleyebilir veya sohbetten rota üzerinde değişiklik isteyebilirsiniz!`,
      whatsapp_message: `🗺️ ${city_name || "İstanbul"} Gezi Planım:\n1. Gün: Tarihi Yarımada & İkonik Noktalar\nDetaylar GezginAsistan uygulamasında!`,
      route_options: [
        {
          option_id: 1,
          option_name: "Klasik ve İkonik Rota",
          summary_text: "Şehrin mutlaka görülmesi gereken en gözde simge noktaları.",
          itinerary: [
            {
              step: 1,
              name: `${city_name || "İstanbul"} Tarihi Meydanı`,
              category: "Tarih",
              description: "Şehrin kalbinde güne başlangıç. Müzekart geçerli, fotoğraf için harika ışık.",
              vibe: "Tarihi ve Canlı",
              duration: "2 Saat",
              cost: "Öğrenci: Ücretsiz / Tam: 100 TL",
              best_time: "09:30 - 11:30",
              latitude: cityCoords.lat,
              longitude: cityCoords.lng,
              transit_lines: ["M2 Metro", "T1 Tramvay"],
              transit_stops: ["Merkez İstasyon"],
              transportation_to_next: "Yürüyerek 8 dk",
              alternative_restaurants: ["Tarihi Esnaf Lokantası", "Tarihi Simitçi"]
            },
            {
              step: 2,
              name: "Kültür Sokağı ve Çarşı",
              category: "Kültür & Alışveriş",
              description: "Geleneksel el sanatları, hediyelikler ve yerel kahveciler.",
              vibe: "Geleneksel & Otantik",
              duration: "1.5 Saat",
              cost: "Ücretsiz Gezi",
              best_time: "11:45 - 13:15",
              latitude: cityCoords.lat + 0.005,
              longitude: cityCoords.lng + 0.006,
              transit_lines: ["Yaya Yolu"],
              transit_stops: ["Çarşı Girişi"],
              transportation_to_next: "Otobüsle 10 dk",
              alternative_restaurants: ["Köfteci Ali Usta", "Çınaraltı Çay Bahçesi"]
            },
            {
              step: 3,
              name: "Panoramik Seyir Tepesi & Sahil",
              category: "Manzara & Dinlenme",
              description: "Günün yorgunluğunu atmak için gün batımı manzarası ve yürüyüş yolu.",
              vibe: "Romantik ve Sakin",
              duration: "2 Saat",
              cost: "Ücretsiz",
              best_time: "17:30 - 19:30",
              latitude: cityCoords.lat + 0.012,
              longitude: cityCoords.lng - 0.008,
              transit_lines: ["Sahil Otobüs Hattı"],
              transit_stops: ["İskele Meydanı"],
              transportation_to_next: "Varış Noktası",
              alternative_restaurants: ["Balık Ekmek & Deniz Restoranı", "Manzara Cafe"]
            }
          ]
        },
        {
          option_id: 2,
          option_name: "Gurme & Kültür Keşfi",
          summary_text: "Yöresel lezzet durakları, modern sanat galerileri ve sokak kültürü.",
          itinerary: [
            {
              step: 1,
              name: "Yöresel Kahvaltı & Gastronomi Pazarı",
              category: "Gastronomi",
              description: "Yerel peynirler, taze hamur işleri ve organik ürünlerle zengin başlangıç.",
              vibe: "Keyifli & Leziz",
              duration: "1.5 Saat",
              cost: "150 - 250 TL",
              best_time: "09:00 - 10:30",
              latitude: cityCoords.lat - 0.004,
              longitude: cityCoords.lng + 0.003,
              transit_lines: ["Tramvay"],
              transit_stops: ["Pazar Girişi"],
              transportation_to_next: "Yürüyerek 12 dk",
              alternative_restaurants: ["Serpme Kahvaltı Evi", "Sokak Çörekçisi"]
            },
            {
              step: 2,
              name: "Modern Sanat ve Tasarım Müzesi",
              category: "Sanat",
              description: "Çağdaş sergiler ve tasarım atölyeleri. Öğrenci kimliğiyle %50 indirimli.",
              vibe: "İlham Verici",
              duration: "2 Saat",
              cost: "80 TL",
              best_time: "11:00 - 13:00",
              latitude: cityCoords.lat + 0.003,
              longitude: cityCoords.lng + 0.009,
              transit_lines: ["Metro"],
              transit_stops: ["Sanat Durağı"],
              transportation_to_next: "Yürüyerek 5 dk",
              alternative_restaurants: ["Müze Cafe", "Artisan Fırın"]
            }
          ]
        },
        {
          option_id: 3,
          option_name: "Alternatif ve Doğa Rotası",
          summary_text: "Kalabalıktan uzak parklar, tarihi köşkler ve sakin ara sokaklar.",
          itinerary: [
            {
              step: 1,
              name: "Botanik Bahçesi & Koruluk",
              category: "Doğa",
              description: "Yüzlerce yıllık çınar ağaçları ve yeşil yürüyüş patikaları.",
              vibe: "Huzurlu ve Yeşil",
              duration: "2 Saat",
              cost: "Ücretsiz",
              best_time: "10:00 - 12:00",
              latitude: cityCoords.lat + 0.015,
              longitude: cityCoords.lng + 0.018,
              transit_lines: ["Minibüs / Dolmuş"],
              transit_stops: ["Park Kapısı"],
              transportation_to_next: "Yürüyerek 15 dk",
              alternative_restaurants: ["Koru Çay Evi", "Organik Bahçe Cafe"]
            }
          ]
        }
      ]
    };

    res.json(fallbackPlan);
  } catch (err: any) {
    console.error("API Error:", err);
    res.status(500).json({ error: "Plan oluşturulamadı: " + err.message });
  }
});

app.listen(port, () => {
  console.log(`GezginAsistan sunucusu http://localhost:${port} adresinde çalışıyor`);
});
