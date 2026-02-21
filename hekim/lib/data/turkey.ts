/**
 * Türkiye 81 il ve ilçe verisi.
 * Büyük şehirler (İstanbul, Ankara, İzmir, Bursa, Antalya, Adana) tam ilçe listesi;
 * diğer illerde merkez ve önemli ilçeler.
 */
export const turkeyData: Record<string, string[]> = {
  Adana: [
    "Seyhan", "Çukurova", "Yüreğir", "Sarıçam", "Ceyhan", "Kozan", "İmamoğlu", "Karataş",
    "Pozantı", "Yumurtalık", "Aladağ", "Feke", "Saimbeyli", "Tufanbeyli",
  ],
  Adıyaman: ["Merkez", "Kahta", "Besni", "Gölbaşı", "Gerger", "Sincik", "Tut", "Çelikhan"],
  Afyonkarahisar: ["Merkez", "Bolvadin", "Dinar", "Sandıklı", "Emirdağ", "Sultandağı", "Şuhut", "Çay", "Dazkırı", "Başmakçı"],
  Ağrı: ["Merkez", "Doğubayazıt", "Patnos", "Diyadin", "Eleşkirt", "Tutak", "Taşlıçay", "Hamur"],
  Aksaray: ["Merkez", "Ortaköy", "Ağaçören", "Eskil", "Gülağaç", "Güzelyurt", "Sarıyahşi"],
  Amasya: ["Merkez", "Suluova", "Taşova", "Merzifon", "Gümüşhacıköy", "Hamamözü", "Göynücek"],
  Ankara: [
    "Çankaya", "Keçiören", "Yenimahalle", "Mamak", "Etimesgut", "Sincan", "Altındağ", "Pursaklar",
    "Gölbaşı", "Çubuk", "Polatlı", "Bala", "Kazan", "Beypazarı", "Elmadağ", "Akyurt", "Ayaş",
    "Haymana", "Kalecik", "Kızılcahamam", "Mihalıççık", "Nallıhan", "Şereflikoçhisar", "Evren", "Güdül",
  ],
  Antalya: [
    "Kepez", "Muratpaşa", "Konyaaltı", "Aksu", "Döşemealtı", "Kemer", "Kumluca", "Manavgat",
    "Serik", "Alanya", "Finike", "Kaş", "Demre", "Elmalı", "Akseki", "Gündoğmuş", "İbradı",
    "Gazipaşa", "Korkuteli", "Düzlerçamı",
  ],
  Ardahan: ["Merkez", "Çıldır", "Göle", "Hanak", "Posof", "Damal"],
  Artvin: ["Merkez", "Hopa", "Borçka", "Arhavi", "Şavşat", "Yusufeli", "Ardanuç", "Murgul"],
  Aydın: ["Efeler", "Nazilli", "Söke", "Kuşadası", "İncirliova", "Germencik", "Bozdoğan", "Çine", "Karpuzlu", "Koçarlı", "Kuyucak", "Sultanhisar", "Yenipazar", "Buharkent", "Didim", "İncirliova"],
  Balıkesir: ["Altıeylül", "Karesi", "Bandırma", "Edremit", "Gönen", "Burhaniye", "Bigadiç", "Susurluk", "Ayvalık", "Erdek", "Sındırgı", "Dursunbey", "İvrindi", "Havran", "Manyas", "Savaştepe", "Balya", "Marmara", "Gömeç"],
  Bartın: ["Merkez", "Kurucaşile", "Ulus", "Amasra"],
  Batman: ["Merkez", "Kozluk", "Sason", "Beşiri", "Gercüş", "Hasankeyf"],
  Bayburt: ["Merkez", "Aydıntepe", "Demirözü"],
  Bilecik: ["Merkez", "Bozüyük", "Osmaneli", "Söğüt", "Gölpazarı", "Pazaryeri", "İnhisar", "Yenipazar"],
  Bingöl: ["Merkez", "Genç", "Solhan", "Karlıova", "Adaklı", "Kiğı", "Yayladere", "Yedisu"],
  Bitlis: ["Merkez", "Tatvan", "Ahlat", "Hizan", "Mutki", "Güroymak", "Adilcevaz"],
  Bolu: ["Merkez", "Gerede", "Mudurnu", "Göynük", "Dörtdivan", "Yeniçağa", "Mengen", "Seben", "Kıbrıscık"],
  Burdur: ["Merkez", "Bucak", "Yeşilova", "Gölhisar", "Tefenni", "Ağlasun", "Altınyayla", "Çavdır", "Karamanlı", "Kemer", "Çeltikçi"],
  Bursa: [
    "Osmangazi", "Nilüfer", "Yıldırım", "Mudanya", "Gemlik", "İnegöl", "Mustafakemalpaşa",
    "İznik", "Orhangazi", "Karacabey", "Büyükorhan", "Harmancık", "Keles", "Orhaneli", "Kestel", "Gürsu",
  ],
  Çanakkale: ["Merkez", "Biga", "Çan", "Gelibolu", "Lapseki", "Ezine", "Yenice", "Bayramiç", "Ayvacık", "Eceabat", "Gökçeada", "Bozcaada"],
  Çankırı: ["Merkez", "Çerkeş", "Eldivan", "Ilgaz", "Kurşunlu", "Orta", "Şabanözü", "Atkaracalar", "Kızılırmak", "Yapraklı", "Bayramören", "Korgun"],
  Çorum: ["Merkez", "Osmancık", "İskilip", "Sungurlu", "Alaca", "Mecitözü", "Oğuzlar", "Kargı", "Boğazkale", "Dodurga", "Laçin", "Ortaköy", "Uğurludağ"],
  Denizli: ["Pamukkale", "Merkezefendi", "Çivril", "Acıpayam", "Tavas", "Honaz", "Buldan", "Sarayköy", "Çal", "Bekilli", "Bozkurt", "Güney", "Kale", "Serinhisar", "Babadan", "Baklan", "Bekilli"],
  Diyarbakır: ["Bağlar", "Kayapınar", "Sur", "Yenişehir", "Bismil", "Çermik", "Çınar", "Çüngüş", "Dicle", "Eğil", "Ergani", "Hani", "Hazro", "Kocaköy", "Kulp", "Lice", "Silvan"],
  Düzce: ["Merkez", "Akçakoca", "Gümüşova", "Kaynaşlı", "Yığılca", "Cumayeri", "Gölyaka"],
  Edirne: ["Merkez", "Keşan", "Uzunköprü", "İpsala", "Havsa", "Lalapaşa", "Meriç", "Süloğlu"],
  Elazığ: ["Merkez", "Kovancılar", "Karakoçan", "Palu", "Baskil", "Maden", "Arıcak", "Sivrice", "Ağın", "Alacakaya", "Keban"],
  Erzincan: ["Merkez", "Tercan", "Refahiye", "Çayırlı", "İliç", "Kemah", "Kemaliye", "Üzümlü", "Otlukbeli"],
  Erzurum: ["Yakutiye", "Palandöken", "Aziziye", "Horasan", "Oltu", "Pasinler", "Karaçoban", "Hınıs", "Tortum", "Şenkaya", "Çat", "İspir", "Narman", "Aşkale", "Pazaryolu", "Uzundere", "Olur", "Köprüköy", "Tekman"],
  Eskişehir: ["Tepebaşı", "Odunpazarı", "Sivrihisar", "Çifteler", "Mahmudiye", "Seyitgazi", "Alpu", "Beylikova", "İnönü", "Günyüzü", "Han", "Mihalıççık", "Sarıcakaya", "Mihalgazi"],
  Gaziantep: ["Şahinbey", "Şehitkamil", "Oğuzeli", "Nizip", "İslahiye", "Nurdağı", "Araban", "Karkamış", "Yavuzeli"],
  Giresun: ["Merkez", "Bulancak", "Espiye", "Tirebolu", "Görele", "Keşap", "Şebinkarahisar", "Dereli", "Doğankent", "Alucra", "Çanakçı", "Eynesil", "Güce", "Piraziz", "Yağlıdere"],
  Gümüşhane: ["Merkez", "Kelkit", "Şiran", "Köse", "Kürtün", "Torul"],
  Hakkâri: ["Merkez", "Yüksekova", "Çukurca", "Şemdinli"],
  Hatay: ["Antakya", "İskenderun", "Samandağ", "Dörtyol", "Kırıkhan", "Reyhanlı", "Altınözü", "Hassa", "Yayladağı", "Belen", "Kumlu", "Erzin", "Payas"],
  Iğdır: ["Merkez", "Tuzluca", "Aralık", "Karakoyunlu"],
  Isparta: ["Merkez", "Yalvaç", "Eğirdir", "Şarkikaraağaç", "Gelendost", "Keçiborlu", "Senirkent", "Sütçüler", "Gönen", "Uluborlu", "Atabey", "Aksu", "Gelendost"],
  İstanbul: [
    "Kadıköy", "Beşiktaş", "Şişli", "Bakırköy", "Ataşehir", "Üsküdar", "Fatih", "Beyoğlu",
    "Maltepe", "Kartal", "Pendik", "Ümraniye", "Sarıyer", "Beykoz", "Eyüpsultan", "Gaziosmanpaşa",
    "Bağcılar", "Bahçelievler", "Bayrampaşa", "Esenler", "Güngören", "Kağıthane", "Küçükçekmece",
    "Sultangazi", "Başakşehir", "Avcılar", "Esenyurt", "Beylikdüzü", "Büyükçekmece", "Çatalca",
    "Silivri", "Arnavutköy", "Sultanbeyli", "Sancaktepe", "Tuzla", "Çekmeköy", "Şile", "Adalar",
  ],
  İzmir: [
    "Konak", "Karşıyaka", "Bornova", "Buca", "Çiğli", "Bayraklı", "Karabağlar", "Balçova",
    "Narlıdere", "Güzelbahçe", "Gaziemir", "Menemen", "Aliağa", "Torbalı", "Kemalpaşa",
    "Menderes", "Seferihisar", "Urla", "Foça", "Dikili", "Bergama", "Kınık", "Tire", "Ödemiş",
    "Bayındır", "Kiraz", "Selçuk", "Çeşme",
  ],
  Kahramanmaraş: ["Onikişubat", "Dulkadiroğlu", "Elbistan", "Afşin", "Pazarcık", "Türkoğlu", "Göksun", "Andırın", "Çağlayancerit", "Nurhak", "Ekinözü"],
  Karabük: ["Merkez", "Safranbolu", "Yenice", "Eflani", "Eskipazar", "Ovacık"],
  Karaman: ["Merkez", "Ermenek", "Ayrancı", "Kazımkarabekir", "Başyayla", "Sarıveliler"],
  Kars: ["Merkez", "Kağızman", "Sarıkamış", "Digor", "Selim", "Arpaçay", "Akyaka", "Susuz"],
  Kastamonu: ["Merkez", "Taşköprü", "Tosya", "Cide", "İnebolu", "Araç", "Bozkurt", "Daday", "Devrekani", "Doğanyurt", "Hanönü", "Küre", "Pınarbaşı", "Seydiler", "Şenpazar", "Abana", "Ağlı", "Azdavay", "Çatalzeytin"],
  Kayseri: ["Melikgazi", "Kocasinan", "Talas", "Develi", "Yahyalı", "Bünyan", "Tomarza", "Pınarbaşı", "Sarıoğlan", "Sarız", "Akkışla", "Felahiye", "Hacılar", "İncesu", "Özvatan", "Sarıoğlan", "Yeşilhisar"],
  Kilis: ["Merkez", "Elbeyli", "Musabeyli", "Polateli"],
  Kırıkkale: ["Merkez", "Yahşihan", "Delice", "Keskin", "Sulakyurt", "Bahşılı", "Balışeyh", "Çelebi", "Karakeçili"],
  Kırklareli: ["Merkez", "Lüleburgaz", "Babaeski", "Vize", "Pınarhisar", "Demirköy", "Kofçaz", "Pehlivanköy"],
  Kırşehir: ["Merkez", "Kaman", "Mucur", "Çiçekdağı", "Akpınar", "Boztepe", "Akçakent"],
  Kocaeli: ["İzmit", "Gebze", "Körfez", "Derince", "Gölcük", "Kandıra", "Karamürsel", "Kartepe", "Başiskele", "Çayırova", "Dilovası", "Karamürsel"],
  Konya: [
    "Selçuklu", "Meram", "Karatay", "Ereğli", "Akşehir", "Beyşehir", "Seydişehir", "Cihanbeyli",
    "Kulu", "Kadınhanı", "Sarayönü", "Ilgın", "Çumra", "Bozkır", "Derebucak", "Hadim", "Taşkent",
    "Yunak", "Altınekin", "Hüyük", "Doğanhisar", "Emirgazi", "Tuzlukçu", "Ahırlı", "Akören", "Derbent", "Halkapınar", "Yalıhüyük",
  ],
  Kütahya: ["Merkez", "Tavşanlı", "Simav", "Gediz", "Emet", "Altıntaş", "Domaniç", "Hisarcık", "Aslanapa", "Dumlupınar", "Pazarlar", "Şaphane", "Çavdarhisar"],
  Malatya: ["Battalgazi", "Yeşilyurt", "Doğanşehir", "Akçadağ", "Darende", "Hekimhan", "Pütürge", "Yazıhan", "Arapgir", "Arguvan", "Kale", "Kuluncak"],
  Manisa: ["Şehzadeler", "Yunusemre", "Akhisar", "Turgutlu", "Salihli", "Alaşehir", "Soma", "Kırkağaç", "Demirci", "Kula", "Saruhanlı", "Gördes", "Selendi", "Gölmarmara", "Ahmetli", "Sarıgöl", "Köprübaşı"],
  Mardin: ["Artuklu", "Midyat", "Nusaybin", "Kızıltepe", "Mazıdağı", "Derik", "Savur", "Yeşilli", "Ömerli", "Dargeçit"],
  Mersin: ["Mezitli", "Yenişehir", "Toroslar", "Akdeniz", "Tarsus", "Erdemli", "Silifke", "Anamur", "Mut", "Gülnar", "Aydıncık", "Bozyazı", "Çamlıyayla"],
  Muğla: ["Menteşe", "Bodrum", "Milas", "Fethiye", "Marmaris", "Dalaman", "Yatağan", "Köyceğiz", "Ortaca", "Ula", "Kavaklıdere", "Seydikemer", "Datça"],
  Muş: ["Merkez", "Bulanık", "Malazgirt", "Varto", "Hasköy", "Korkut"],
  Nevşehir: ["Merkez", "Ürgüp", "Avanos", "Gülşehir", "Derinkuyu", "Acıgöl", "Kozaklı", "Hacıbektaş"],
  Niğde: ["Merkez", "Bor", "Çiftlik", "Ulukışla", "Altunhisar", "Çamardı"],
  Ordu: ["Altınordu", "Ünye", "Fatsa", "Terme", "Çamaş", "Çaybaşı", "Akkuş", "Aybastı", "Gölköy", "Gülyalı", "Gürgentepe", "İkizce", "Kabadüz", "Kabataş", "Korgan", "Kumru", "Mesudiye", "Perşembe", "Ulubey"],
  Osmaniye: ["Merkez", "Kadirli", "Düziçi", "Bahçe", "Hasanbeyli", "Sumbas", "Toprakkale"],
  Rize: ["Merkez", "Çayeli", "Ardeşen", "Pazar", "Fındıklı", "Kalkandere", "İyidere", "Güneysu", "Derepazarı", "Hemşin", "Çamlıhemşin", "İkizdere"],
  Sakarya: ["Adapazarı", "Serdivan", "Erenler", "Sapanca", "Kocaali", "Akyazı", "Geyve", "Hendek", "Karapürçek", "Karasu", "Kaynarca", "Kırkpınar", "Pamukova", "Söğütlü", "Taraklı", "Ferizli", "Arifiye"],
  Samsun: ["İlkadım", "Atakum", "Canik", "Bafra", "Çarşamba", "Terme", "Tekkeköy", "Vezirköprü", "Havza", "Alaçam", "Asarcık", "Ayvacık", "Kavak", "Ladik", "Salıpazarı", "19 Mayıs", "Yakakent"],
  Şanlıurfa: ["Eyyübiye", "Haliliye", "Karaköprü", "Viranşehir", "Siverek", "Suruç", "Akçakale", "Birecik", "Harran", "Bozova", "Hilvan", "Ceylanpınar", "Halfeti"],
  Siirt: ["Merkez", "Kurtalan", "Pervari", "Baykan", "Şirvan", "Eruh", "Tillo"],
  Sinop: ["Merkez", "Boyabat", "Gerze", "Ayancık", "Durağan", "Türkeli", "Erfelek", "Dikmen", "Saraydüzü"],
  Şırnak: ["Merkez", "Cizre", "Silopi", "İdil", "Uludere", "Beytüşşebap", "Güçlükonak"],
  Sivas: ["Merkez", "Şarkışla", "Yıldızeli", "Suşehri", "Zara", "Kangal", "Divriği", "Gürün", "Gemerek", "Hafik", "İmranlı", "Akıncılar", "Altınyayla", "Doğanşar", "Gölova", "Koyulhisar", "Ulaş"],
  Tekirdağ: ["Süleymanpaşa", "Çorlu", "Çerkezköy", "Muratlı", "Hayrabolu", "Malkara", "Saray", "Şarköy", "Marmaraereğlisi"],
  Tokat: ["Merkez", "Turhal", "Reşadiye", "Zile", "Erbaa", "Niksar", "Almus", "Pazar", "Yeşilyurt", "Artova", "Başçiftlik", "Sulusaray"],
  Trabzon: ["Ortahisar", "Akçaabat", "Yomra", "Of", "Sürmene", "Arsin", "Vakfıkebir", "Çarşıbaşı", "Maçka", "Beşikdüzü", "Şalpazarı", "Tonya", "Düzköy", "Hayrat", "Köprübaşı", "Dernekpazarı", "Araklı"],
  Tunceli: ["Merkez", "Pertek", "Mazgirt", "Çemişgezek", "Hozat", "Ovacık", "Nazımiye", "Pülümür"],
  Uşak: ["Merkez", "Banaz", "Eşme", "Karahallı", "Sivaslı", "Ulubey"],
  Van: ["İpekyolu", "Tuşba", "Edremit", "Erciş", "Özalp", "Başkale", "Çaldıran", "Gürpınar", "Muradiye", "Bahçesaray", "Çatak", "Gevaş", "Saray"],
  Yalova: ["Merkez", "Çınarcık", "Çiftlikköy", "Altınova", "Termal", "Armutlu"],
  Yozgat: ["Merkez", "Sorgun", "Yerköy", "Boğazlıyan", "Akdağmadeni", "Şefaatli", "Çayıralan", "Çekerek", "Saraykent", "Yenifakılı", "Kadışehri", "Aydıncık", "Çandır", "Saraykent"],
  Zonguldak: ["Merkez", "Ereğli", "Çaycuma", "Devrek", "Alaplı", "Gökçebey", "Kilimli", "Kozlu"],
};

import { slugify } from "@/lib/utils";

/** İl isimlerinin sıralı listesi (alfabetik). */
export const turkeyProvinces = Object.keys(turkeyData).sort((a, b) => a.localeCompare(b, "tr"));

/** İl slug'ı (URL için: İstanbul -> istanbul). */
export function provinceToSlug(name: string): string {
  return slugify(name);
}

/** Slug'dan il adı (ilk eşleşen). */
export function slugToProvince(slug: string): string | null {
  const lower = slug.toLowerCase();
  const found = turkeyProvinces.find((p) => provinceToSlug(p) === lower);
  return found ?? null;
}

/** İlçe slug'ı (URL için). */
export function districtToSlug(name: string): string {
  return slugify(name);
}

/** İl ve ilçe slug'ından ilçe adı. */
export function slugToDistrict(provinceSlug: string, districtSlug: string): string | null {
  const province = slugToProvince(provinceSlug);
  if (!province) return null;
  const districts = turkeyData[province] ?? [];
  const lower = districtSlug.toLowerCase();
  const found = districts.find((d) => districtToSlug(d) === lower);
  return found ?? null;
}
