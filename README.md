# DevrimBot (Arşiv)

> [!WARNING]
> **Bu depo arşivlenmiştir ve artık geliştirilmemektedir.**
> Kod, 2021 yılındaki haliyle referans amacıyla korunmaktadır. Botun modern sürümü ayrı bir depoda sıfırdan geliştirilecektir.

Bu proje, 2020-2021 yıllarında **Discord.js v12** ve dönemin popüler Node.js kütüphaneleriyle yazılmış bir Discord botudur. Ekonomi, eğlence, moderasyon, seviye, kayıt ve daha birçok özelliği destekler.

Arşivlenirken uygunsuz içerikli NSFW komutları kaldırıldı ve küfür engeli listesi `bot.js` içinden [`veri/kufur-listesi.json`](veri/kufur-listesi.json) dosyasına taşındı.

## Neden çalışmıyor?
- **Discord.js v12** desteği sona erdi; kod v13+ ile kaldırılan API'lere (`hasPermission`, `APIMessage`, `message` eventi vb.) bağımlıdır.
- **Node.js 12.x** hedeflenmiştir; bu sürümün desteği Nisan 2022'de sona erdi.
- `best-tools@1.0.8` npm'den kaldırıldığı için `npm install` başarısız olur.
- Kullanılan bazı dış servisler (monkedev, covid19.mathdro.id, deprem API'si) artık yanıt vermemektedir.
- `npm audit` çok sayıda bilinen güvenlik açığı raporlar.

## Özellikler
- Ekonomi sistemi (banka, market, kasa, slot, düello)
- Eğlence ve oyun komutları
- Moderasyon araçları (ban, kick, uyarı, mod-log, slowmode)
- Seviye ve itibar sistemi
- Kayıt sistemi
- Otomatik rol, otomatik tag, sayaç, giriş-çıkış, küfür/reklam/caps engel sistemleri
- Yapay zeka sohbet kanalı

## Proje yapısı
```
bot.js                Ana dosya: client, komut yükleyici ve event'ler
ayarlar.json          Prefix ve bot sahibi ID'si
veri/                 Küfür engeli kelime listesi
komutlar/             113 komut dosyası (dosya öneki kategoriyi belirtir: m = moderasyon, p = ekonomi…)
inlineReply.js        Discord.js v12 için yanıtlama (reply) yaması
util/Util.js          Düello komutunun yardımcı fonksiyonları
util/eventLoader.js   Kullanılmıyor
events/               Kullanılmıyor
```

## Orijinal kurulum (tarihsel)
Aşağıdaki adımlar 2021'deki ortam içindir ve bugün doğrudan çalışmaz.

```bash
git clone https://github.com/C1H4N/devrimpri.git
cd devrimpri
npm install
token=DISCORD_BOT_TOKENINIZ npm start
```

Bot, token'ı `process.env.token` üzerinden okur (ilk olarak Glitch üzerinde barındırılıyordu). Token'ınızı asla depoya eklemeyin.

## Lisans
[MIT](LICENSE)
