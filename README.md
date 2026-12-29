# Bir Varmış Bir Yokmuş | Anadolu Masalları Arşivi

8 Anadolu masalını okutan, havaya göre masal öneren ve metin analiziyle zenginleştirilmiş web sitesi.

## Dosyalar
- `index.html`: Sayfa iskeleti
- `style.css`: Tasarım
- `script.js`: 8 masalın metni, arama, filtre ve okuma penceresi (vizeden beri değişmedi)
- `features.js`: Finalde eklenen API, animasyon, sesli okuma ve oyun kodları
- `metinler/`: Masalların TXT dosyaları (`tum_masallar.txt` hepsini içerir)
- `analiz/masal_metin_analizi.ipynb`: Google Colab metin analizi
- `images/`: Masalların sade çizimleri (`ilk-gorseller/` içinde vizedeki görseller)
- `fonts/`

## Analiz ve API birbirine nasıl bağlanıyor?
`script.js` → TXT dosyaları → Google Colab → `MASAL_ANALIZI` (features.js) → site

| Dışarıdan gelen | Analizden gelen | Sitede olan |
|---|---|---|
| Şehrin havası | Hangi masalda su, ateş, rüya, sevgi, macera yoğun | O havaya uygun masal önerilir |
| Hava + resim servisi | Masallardaki kahraman, nesne ve yerler | Masalını Düşle oyunu |
| - | Tema ve gerilim puanı | "Bugün Canın Ne İstiyor?" seçicisi, yaş rozeti, masalın ezgisi |

## API'ler (hepsi anahtarsız)
| API | Ne yapıyor? | Ulaşılamazsa |
|---|---|---|
| Open-Meteo | Sıcaklık, hava, bulut, rüzgâr, gün batımı | Güneş hesabına göre gece/gündüz teması |
| BigDataCloud | Konumdan şehir adı | "Bulunduğun yer" yazar |
| Pollinations | Seçilen motiflerden resim çizer (günde 6) | Hak eksilmez, yeniden denenir |
| Web Speech (tarayıcıda hazır) | Masalı sesli okur, okunan cümle parlar | "Türkçe ses yüklü değil" notu çıkar |

Yağmur, kar ve yıldızlar API değildir: havayı Open-Meteo bildirir, `<canvas>` çizer.

Konum izni verilmezse İstanbul kullanılır. BigDataCloud yalnızca cihazdan gelen gerçek konumu kabul ettiği için bu durumda çağrılmaz.

**Google neden kullanılmadı?** Gemini API anahtar ister. Anahtar tarayıcı koduna yazılırsa herkes görebilir. Görsel üretimi de ücretsiz pakette değildir.

## Kütüphaneler
GSAP + ScrollTrigger · Python: re, NLTK, scikit-learn, Transformers (BERT), Pandas, Matplotlib, Seaborn, WordCloud, Plotly

## Bağlantılar
- **Geliştirici:** Ekin Aydın
- **Vize Sunum Videosu:** [Videoyu İzle](https://youtu.be/d5sJ6WxJ2zA)
