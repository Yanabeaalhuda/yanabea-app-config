/**
 * Yanabea Al Huda — Remote App Config Worker
 * Route in Cloudflare: www.yanabealhuda.com/app-config.json
 *
 * Synced with cloudflare/app-config.json (version 2) and live yanabealhuda.com URLs.
 */

const CONFIG = {
  version: 2,
  updatedAt: "2026-12-22",
  whatsappUrl:
    "https://wa.me/966568666399?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%B9%D8%B1%D9%88%D8%B6%20%D8%A7%D9%84%D9%81%D9%86%D8%A7%D8%AF%D9%82",
  promos: [
    {
      badgeAr: "عرض موسم العمرة",
      badgeEn: "Umrah Season",
      titleAr: "إقامات فاخرة قرب الحرمين",
      titleEn: "Luxury Stays Near Haramain",
      subAr: "أسعار خاصة للحجوزات المبكرة والمجموعات",
      subEn: "Special rates for early & group bookings",
      ctaAr: "استكشف العروض",
      ctaEn: "Explore Offers",
      url: "https://www.yanabealhuda.com/hotels"
    },
    {
      badgeAr: "احجز عبر واتساب",
      badgeEn: "WhatsApp Concierge",
      titleAr: "تأكيد فوري وخدمة VIP",
      titleEn: "Instant VIP Confirmation",
      subAr: "فريقنا يختار لك أفضل غرفة بأفضل سعر",
      subEn: "Our advisors find your ideal room & rate",
      ctaAr: "تحدث مع مستشارنا",
      ctaEn: "Chat with Us",
      url: "whatsapp"
    }
  ],
  hotels: [
    {
      nameAr: "فندق بولمان زمزم مكة",
      nameEn: "Pullman Zamzam Makkah",
      locAr: "مكة المكرمة • 5 نجوم",
      locEn: "Makkah • 5 Stars",
      tagAr: "5 نجوم",
      tagEn: "5 Stars",
      url: "https://www.yanabealhuda.com/hotels/zamzam-pullman-makkah"
    },
    {
      nameAr: "ساعة مكة فيرمونت",
      nameEn: "Makkah Clock Royal Tower",
      locAr: "مكة المكرمة • 5 نجوم",
      locEn: "Makkah • 5 Stars",
      tagAr: "5 نجوم",
      tagEn: "5 Stars",
      url: "https://www.yanabealhuda.com/hotels/makkah-clock-royal-tower-fairmont-hotel"
    },
    {
      nameAr: "فندق كونراد مكة",
      nameEn: "Conrad Jabal Omar Makkah",
      locAr: "مكة المكرمة • 5 نجوم",
      locEn: "Makkah • 5 Stars",
      tagAr: "5 نجوم",
      tagEn: "5 Stars",
      url: "https://www.yanabealhuda.com/hotels/conrad-jabal-omar-makkah"
    },
    {
      nameAr: "فندق أنجم مكة",
      nameEn: "Anjum Hotel Makkah",
      locAr: "مكة المكرمة • 5 نجوم",
      locEn: "Makkah • 5 Stars",
      tagAr: "5 نجوم",
      tagEn: "5 Stars",
      url: "https://www.yanabealhuda.com/hotels/anjum-hotel-makkah-%D9%81%D9%86%D8%AF%D9%82-%D8%A7%D9%86%D8%AC%D9%85-%D9%85%D9%83%D8%A9"
    }
  ]
};

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, OPTIONS"
        }
      });
    }

    return new Response(JSON.stringify(CONFIG, null, 2), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=300, s-maxage=600",
        "Access-Control-Allow-Origin": "*",
        "X-Content-Type-Options": "nosniff"
      }
    });
  }
};
