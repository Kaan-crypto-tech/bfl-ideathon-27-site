# BFL Ideathon '27

Türkçe, duyarlı tek sayfalı etkinlik sitesi. Herhangi bir paket kurulumu veya derleme adımı gerekmez.

## Çalıştırma

`index.html` dosyasını tarayıcıda açabilir veya proje klasöründe yerel bir sunucu başlatabilirsin:

```sh
python3 -m http.server 8000
```

Ardından `http://localhost:8000` adresini aç.

## Google Forms bağlantıları

Yayınlanmış form bağlantılarını [script.js](./script.js) dosyasının en üstündeki `GOOGLE_FORM_URLS` alanlarına yapıştır:

```js
const GOOGLE_FORM_URLS = {
  team: "TAKIM_FORMUNUN_GOOGLE_FORMS_URLSI",
  individual: "BIREYSEL_FORMUN_GOOGLE_FORMS_URLSI",
};
```

`team` takım başvurusu kartını, `individual` bireysel başvuru kartını etkinleştirir. URL'ler boş bırakıldığında kartlar pasif görünür.

## Logo

Şu anki yer tutucu logo [logo.svg](./logo.svg) dosyasıdır. `logo.png` hazır olduğunda `index.html` içindeki `logo.svg` kaynaklarını `logo.png` olarak değiştirip dosyayı proje klasörüne ekle.
