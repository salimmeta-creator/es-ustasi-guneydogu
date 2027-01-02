# Spud: Güneydoğu

Petrol bazlı çamur (OBM) ile sondaj oyunu. Saha, şirket temsilcisi ve kule seç; hedef derinliğe kadar çamur ağırlığını, ES'i, OWR'ı, reolojiyi ve tank seviyelerini yönet.

- 7 saha, 3 temsilci seviyesi, 5 kule (kelly / top drive, double / stand)
- Aralık bazlı çamur programı, casing, perforasyon ve üretim
- Dik, eğimli ve yatay kuyu
- Kick, kaçak, yıkıntı, takım sıkışması, kuyu çökmesi, kurtarma ve sidetrack
- Gece-gündüz, hava olayları ve hatların donması
- Bütçe (AFE) takibi ve ek ödenek talebi

Sahalar, formasyonlar, basınçlar, dozlar, kuleler ve fiyatlar temsilidir; saha hesabı için kullanılmaz.

## Çalıştırma

`index.html` dosyasını tarayıcıda aç. Kurulum gerekmez.

## Geliştirme

Kaynaklar `src/` içindedir. Değişiklikten sonra:

```
sh build.sh             # index.html dosyasını üretir
node test/bot.js v      # otomatik oyuncu: v dik, s eğimli, h yatay
node test/hivis.js      # SPP, hi-vis, kaçak ve pack-off zinciri (hivis-ui.js: tarayıcıda)
node test/hazirlik.js   # casing öncesi kuyu hazırlığı
node test/dondur.js     # telefonda "yatay çevir" uyarısı
node test/kule.js       # tarayıcı testi (Playwright gerekir)
```

| Dosya | İçerik |
|---|---|
| `src/model.js` | Kuyu, çamur, kule ve maliyet modeli |
| `src/ui.js` | Arayüz ve kuyu sahnesi |
| `src/env.js` | Hava, gece-gündüz, kamp ekibi, kule çizimi |
| `src/camp.js` | Mühendis barakaları |
| `src/logo.js` | Logo, `src/logo.py` ile üretilir |
| `src/icons.js` | Saha, temsilci ve kule simgeleri |
| `src/intro.js` | Açılış animasyonu (`index.html#atla` ile atlanır) |

Yazı tipi: Barlow (SIL Open Font License, `fonts/LICENSE`).
