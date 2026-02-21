# CURSOR'A VERECEĞİN PROMPT — DermaTurkey

Aşağıdaki prompt'u Cursor'daki Claude'a ver.

---

## PROMPT BAŞLANGIÇ ##

Bu repo'da "DermaTurkey" adlı bir dermatoloji uzmanı bulma ve randevu platformu geliştiriyoruz. Tüm siteyi baştan sona kur. İzin sorma, onay bekleme, direkt yap.

Tasarım için bu skill'i referans al:
https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md

---

## PROJE HAKKINDA

DermaTurkey, Türkiye'deki dermatoloji uzmanlarını (cilt doktorlarını) bir araya getiren bir hasta kazanım platformu. Bu bir genel doktor sitesi DEĞİL — sadece ve sadece dermatoloji. Bu niş odak siteyi rakiplerinden ayırıyor.

Konumlandırma: "DoktorTakvimi size bir sayfa verir. DermaTurkey size hasta getirir."

İlk odak şehir: İstanbul. Sonra Ankara, İzmir genişleyecek.

---

## MARKA

- **İsim:** DermaTurkey
- **Slogan:** "Cildiniz için doğru uzmanı bulun"
- **Ton:** Profesyonel ama samimi, güven veren, temiz, medikal ama soğuk değil
- **Renk paleti:**
  - Ana renk: Koyu teal/petrol (#0F766E) — güven, sağlık, profesyonellik
  - Açık teal: (#14B8A6) — butonlar, vurgular
  - Aksan: Sıcak turuncu/amber (#F59E0B) — CTA butonları, dikkat çekici noktalar
  - Arka plan: Çok açık mint/beyaz (#F0FDFA) — hero section gradient
  - Nötr: Slate tonları (#0F172A metin, #64748B ikincil metin)
- **Font:** "DM Sans" (Google Fonts) — modern, okunabilir, medikal hissi veren
- **Logo:** Text logo "Derma" koyu teal + "Turkey" amber/turuncu renkte. Yanında minimal cilt/yaprak ikonu.

---

## TECH STACK

- Next.js 14+ (App Router, TypeScript strict mode)
- Tailwind CSS + shadcn/ui (zaten kurulu)
- Firebase Auth (Email/Password + Google) — zaten kurulu
- Cloud Firestore — zaten kurulu
- Firebase Storage — zaten kurulu
- Firebase Admin SDK (server-side) — zaten kurulu
- React Hook Form + Zod
- SWR
- Lucide React (ikonlar)

## Firebase Config (.env.local zaten var)
```
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyAPd7v30SYsl_8jRekZhOkIaYy1izw_pxQ
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=hekim-92666.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=hekim-92666
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=hekim-92666.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=827657287223
NEXT_PUBLIC_FIREBASE_APP_ID=1:827657287223:web:1580271025dc59d0ec31b2
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-854MQ810NG
```

---

## MİMARİ

- Public sayfalar (ana sayfa, doktor profil, arama, SEO sayfaları) → Next.js SSR/SSG + Firebase Admin SDK
- Private sayfalar (doktor dashboard, hasta paneli) → Client-side + Firebase client SDK
- API Routes → Hassas işlemler (randevu oluşturma, yorum moderasyonu)
- Firestore'da JOIN yok → sık kullanılan alanları denormalize et (doctorName, specialtyName)

---

## SAYFALAR VE ÖZELLİKLER — HEPSİNİ KUR

### 1. LAYOUT (app/layout.tsx)

**Header:**
- Sol: DermaTurkey logosu (text logo — "Derma" koyu teal + "Turkey" amber)
- Orta: Navigation — "Dermatologlar", "Tedaviler", "Blog", "Hakkımızda"
- Sağ: "Giriş Yap" (ghost) + "Randevu Al" (filled, amber CTA)
- Sticky, scroll'da glassmorphism efekti (backdrop-blur)
- Mobile: hamburger menü

**Footer:**
- 4 kolon: DermaTurkey açıklama, Tedaviler linkleri, Kurumsal linkler, İletişim
- Alt: Copyright + KVKK + Gizlilik Politikası
- Koyu teal arka plan, beyaz yazı

### 2. ANA SAYFA (app/page.tsx)

**Hero Section:**
- Büyük gradient arka plan (açık mint → beyaz)
- Sol tarafta: Başlık "Cildiniz için doğru uzmanı bulun", alt başlık "İstanbul'un en deneyimli dermatologları, doğrulanmış hasta yorumları ve anında randevu"
- Arama kutusu (büyük, gölgeli, beyaz kart içinde):
  - Input: "Ne arıyorsunuz? (akne, leke, saç dökülmesi...)"
  - Şehir seçici: "📍 İstanbul" (dropdown — İstanbul, Ankara, İzmir)
  - "Uzman Bul →" butonu (amber CTA)
- Popüler aramalar tag'leri: [Akne Tedavisi] [Cilt Lekesi] [Saç Dökülmesi] [Botoks] [Lazer Epilasyon] [PRP] [Sedef Hastalığı] [Egzama] — teal outline butonlar
- Sağ tarafta: Doktor stethoscope veya cilt bakım illüstrasyon alanı (placeholder div, sonra görsel eklenecek)

**Tedaviler Bölümü:**
- Başlık: "Popüler Dermatoloji Tedavileri"
- 8 kart grid (4x2 desktop, 2x4 mobile):
  1. Akne & Sivilce Tedavisi
  2. Cilt Lekeleri & Melazma
  3. Saç Dökülmesi & PRP
  4. Botoks & Dolgu
  5. Lazer Epilasyon
  6. Sedef Hastalığı
  7. Egzama & Dermatit
  8. Cilt Kanseri Taraması
- Her kartta: Lucide ikon + tedavi adı + kısa açıklama + "Uzman Bul →"
- Hover'da kart yükselir (translateY -4px + shadow büyür)

**Nasıl Çalışır Bölümü:**
- 3 adım yatay kart:
  1. 🔍 "Sorununuzu Yazın" — "Cilt probleminizi veya istediğiniz tedaviyi arayın"
  2. 👨‍⚕️ "Uzmanınızı Seçin" — "Yorumları okuyun, fiyatları karşılaştırın, size en uygun dermatoloğu seçin"
  3. 📅 "Randevunuzu Alın" — "Online veya yüz yüze randevunuzu anında oluşturun"
- Aralarında çizgi/ok bağlantısı

**Öne Çıkan Doktorlar Bölümü:**
- Başlık: "İstanbul'un Öne Çıkan Dermatologları"
- 4 doktor kartı (mock data — gerçek değil):
  - Avatar placeholder (initials)
  - "Uzm. Dr. Ayşe Kaya" — Dermatoloji
  - ⭐ 4.9 (127 yorum)
  - 📍 Kadıköy, İstanbul
  - 💰 Muayene: 1.200₺
  - 🟢 "Bu hafta müsait"
  - [Profili Gör] butonu
- Kart tasarımı: beyaz, yuvarlak köşe, ince border, hover shadow

**İstatistik Banner:**
- Koyu teal arka plan, beyaz yazı
- 4 metrik yan yana: "200+ Dermatolog" | "15.000+ Hasta Yorumu" | "50.000+ Randevu" | "4.8 Ortalama Puan"
- Sayılar büyük ve bold

**Doktor CTA Bölümü:**
- Gradient arka plan (teal → koyu teal)
- "Dermatolog musunuz?" büyük başlık
- "DermaTurkey'e katılın, dijital varlığınızı güçlendirin, yeni hastalarınıza ulaşın."
- "Ücretsiz Başlayın →" butonu (amber, büyük)
- "İlk 50 doktora Kurucu Doktor ayrıcalıkları" alt metin

**Güven Bölümü:**
- 3 kart: "✅ Doğrulanmış Uzmanlar — Tüm doktorların diploma ve uzmanlık belgeleri kontrol edilir" | "⭐ Gerçek Hasta Yorumları — Sadece randevu almış hastalar yorum yazabilir" | "🔒 Güvenli Platform — KVKK uyumlu, kişisel verileriniz güvende"

### 3. ARAMA SAYFASI (app/ara/page.tsx)

- URL: /ara?q=akne&il=istanbul
- Sol sidebar: Filtreler
  - İlçe (Kadıköy, Beşiktaş, Şişli, Bakırköy, Ataşehir, Üsküdar...)
  - Tedavi türü (Akne, Leke, PRP, Botoks, Lazer...)
  - Cinsiyet (Kadın / Erkek / Farketmez)
  - Müsaitlik (Bugün / Bu hafta / Online)
  - Puan (4+ / 4.5+ / 5)
  - Ücret aralığı (slider)
  - Deneyim (5+ / 10+ / 15+ yıl)
- Sağ: Doktor listesi
  - Her kart: Avatar, isim, unvan, puan, yorum sayısı, ilçe, fiyat, müsaitlik, tedaviler (tag), "Randevu Al" butonu
  - Sıralama: "En yüksek puan / En çok yorum / En uygun fiyat"
- Mobile: filtreler drawer/sheet olarak açılır
- Şimdilik mock data kullan (8-10 örnek doktor)

### 4. DOKTOR PROFİL SAYFASI (app/dr/[slug]/page.tsx)

- URL: /dr/istanbul-dermatolog-ayse-kaya
- Üst kısım: Kapak alanı (açık teal gradient)
  - Avatar (büyük, yuvarlak)
  - İsim, unvan, uzmanlık
  - ⭐ Puan (X yorum)
  - 📍 Konum
  - 💰 Muayene ücreti
  - 🟢 Müsaitlik durumu
  - [📅 Randevu Al] [💬 Mesaj] [📞 Ara] butonları
- Profil durumu: ✅ Diploma doğrulanmış, ✅ X doğrulanmış yorum, Profil %100
- Sekmeler: [Hakkında] [Tedaviler] [Yorumlar] [Konum]
- Hakkında: Biyografi, eğitim, sertifikalar, diller
- Tedaviler & Fiyatlar tablosu
- Yorumlar: Puan dağılımı (bar chart), yorum listesi (avatar, isim, tarih, puan, yorum metni, doktor yanıtı)
- Konum: Google Maps placeholder + adres + ulaşım bilgisi + park + engelli erişimi
- Sağ sidebar (desktop): Randevu takvimi mini kartı — tarih seçici + müsait saatler
- Benzer Doktorlar: 3 kart (aynı ilçe, dermatoloji)
- Mock data kullan

### 5. RANDEVU ALMA (app/dr/[slug]/randevu/page.tsx)

- Adım 1: Tarih seçimi (takvim component)
- Adım 2: Saat seçimi (müsait saatler grid)
- Adım 3: Randevu tipi [Yüz yüze / Online]
- Adım 4: Hasta bilgileri (ad, telefon, şikayet notu)
- Adım 5: Özet + "Randevu Talebi Gönder"
- Başarılı: Konfeti/onay animasyonu + "Doktorunuz en kısa sürede onaylayacak" mesajı
- Form validation: Zod + React Hook Form
- Mock — Firestore'a kayıt (appointments collection)

### 6. AUTH SAYFALARI

**Hasta Giriş (app/giris/page.tsx):**
- Email + şifre formu
- Google ile giriş butonu
- "Hesabınız yok mu? Kayıt olun" linki
- Firebase Auth entegrasyonu (gerçek çalışsın)

**Hasta Kayıt (app/kayit/page.tsx):**
- Ad, email, telefon, şifre
- Google ile kayıt
- Firebase Auth + Firestore users collection'a kayıt

**Doktor Kayıt (app/doktor/kayit/page.tsx):**
- Ad, email, telefon, şifre
- Unvan seçimi (Prof. Dr. / Doç. Dr. / Uzm. Dr. / Dr.)
- Deneyim yılı
- İl / İlçe
- Diploma yükleme alanı (Firebase Storage)
- Firebase Auth (role: "doctor") + Firestore doctors collection

### 7. DOKTOR DASHBOARD (app/doktor/dashboard/page.tsx)

- Sol sidebar: Navigation (Dashboard, Profil, Takvim, Randevular, Yorumlar, Abonelik)
- Ana alan:
  - Hoş geldin kartı: "Hoş geldiniz, Dr. Ayşe"
  - 4 metrik kartı: Profil Görüntülenme (bu ay), Randevu Sayısı, Ortalama Puan, Telefon Tıklaması
  - Son randevular tablosu (hasta adı, tarih, durum, işlem)
  - Son yorumlar listesi
- Mock data ile çalışsın

**Doktor Profil Düzenleme (app/doktor/profil/page.tsx):**
- Biyografi düzenleme
- Tedaviler ekleme/çıkarma (tag input)
- Fiyatlar güncelleme
- Fotoğraf yükleme (Firebase Storage)
- Lokasyon bilgileri (adres, çalışma saatleri)
- Tümü Firestore'a kaydedilsin

**Doktor Takvim (app/doktor/takvim/page.tsx):**
- Haftalık görünüm
- Çalışma günleri toggle
- Saat aralıkları ayarlama
- Randevu süresi seçimi (15dk/20dk/30dk)
- Firestore'a kaydedilsin

**Doktor Randevular (app/doktor/randevular/page.tsx):**
- Randevu listesi (tarih, hasta, durum)
- Onayla / Reddet butonları
- Durum filtreleme (Bekleyen, Onaylı, Tamamlanan)

### 8. ADMIN PANELİ (app/admin/page.tsx)

- Doktor onaylama listesi (bekleyen doktorlar, diploma inceleme, onayla/reddet)
- Yorum moderasyonu (bekleyen yorumlar, onayla/reddet)
- Basit istatistikler (toplam doktor, hasta, randevu, yorum)
- Sadece role: "admin" olan kullanıcılar erişebilir

### 9. SEO SAYFALARI

**Tedavi sayfaları (app/tedavi/[slug]/page.tsx):**
- URL: /tedavi/akne-tedavisi
- Her tedavi için: Açıklama (800+ kelime placeholder), SSS (5 soru), bu tedaviyi yapan doktorlar listesi
- Schema.org MedicalProcedure markup

**Tedavi + Şehir (app/tedavi/[slug]/[il]/page.tsx):**
- URL: /tedavi/akne-tedavisi/istanbul
- Başlık: "İstanbul'da Akne Tedavisi — En İyi Dermatologlar"
- Doktor listesi + SSS + açıklama

**İlçe sayfaları (app/dermatoloji/istanbul/[ilce]/page.tsx):**
- URL: /dermatoloji/istanbul/kadikoy
- "Kadıköy Dermatolog" SEO sayfası

Her SEO sayfasında:
- Proper <title>, <meta description>
- Schema.org JSON-LD
- Open Graph tags
- Canonical URL

### 10. YORUM SİSTEMİ

- Sadece randevusu "completed" olan hasta yorum yazabilir
- Puanlama: Genel (1-5), Dakiklik, İlgi, Bilgilendirme, Temizlik, Bekleme süresi (dk)
- Yazılı yorum (opsiyonel, min 20 karakter)
- Yorum submit → status: "pending" → admin onayı → "approved"
- Doktor yanıt yazabilir
- Reviews collection'a Firestore'a kayıt

---

## FIRESTORE COLLECTIONS

```
users/           — {email, name, phone, role, avatarUrl, createdAt}
doctors/         — {userId, title, slug, name, bio, experienceYears, gender, specialtyName: "Dermatoloji", treatments[], consultationFee, onlineFee, primaryCity, primaryDistrict, viewCount, reviewCount, averageRating, isFounder, subscriptionTier, avatarUrl, ...}
  └── locations/ — {name, address, city, district, phone, workingHours, appointmentDuration, ...}
treatments/      — {name, slug, description, symptoms[]}
appointments/    — {patientId, patientName, doctorId, doctorName, date, timeSlot, type, status, patientNote, referralSource, ...}
reviews/         — {appointmentId, patientId, doctorId, overallRating, comment, doctorReply, status, ...}
favorites/       — {patientId, doctorId}
blogPosts/       — {doctorId, title, slug, content, status, ...}
subscriptions/   — {doctorId, tier, status, ...}
```

Tüm doctor kayıtlarında specialtyName her zaman "Dermatoloji" olacak çünkü site sadece dermatologlara özel.

---

## TASARIM PRENSİPLERİ

- Dermatoloji/cilt teması — temiz, hijyenik, modern hissi
- Koyu teal + amber renk kombinasyonu — DoktorTakvimi'nin mavilerinden farklılaş
- Bol beyaz alan, yumuşak gölgeler, yuvarlak köşeler
- Kartlarda hover efektleri (translateY + shadow geçişi)
- Glassmorphism header (backdrop-blur scroll'da)
- Gradient'ler: açık mint → beyaz (hero), koyu teal → teal (CTA)
- Skeleton loading states (her veri çekiminde)
- Mobile-first responsive
- Tüm metinler Türkçe
- Lucide React ikonları kullan
- Gerçek bir sağlık platformu gibi profesyonel görünsün

---

## KRİTİK KURALLAR

1. TypeScript strict mode, `any` KULLANMA
2. Her form'da Zod validation
3. Tüm public sayfalar SSR/SSG (SEO için)
4. Firebase Auth gerçek çalışsın (kayıt, giriş, çıkış)
5. Firestore'a gerçek CRUD yap (doktor kayıt, randevu oluşturma, yorum yazma)
6. Henüz doktor yokken mock data göster (8-10 örnek dermatolog)
7. Mobile responsive ZORUNLU
8. Loading states + error handling her yerde
9. .env.local'daki Firebase config'i kullan
10. İzin sorma, hepsini direkt yap

Şimdi tüm sayfaları ve özellikleri sırasıyla oluştur. Başla.

## PROMPT BİTİŞ ##
