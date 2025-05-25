# DevrimBot

Bu proje, 2020-2021 yıllarında geliştirilmiş, **Discord.js v12** ve dönemin popüler Node.js kütüphaneleriyle yazılmış bir Discord botudur. Ekonomi, eğlence, moderasyon, seviye, NSFW ve daha birçok özelliği destekler.

> **UYARI:**
> - Proje **güncel değildir** ve modern Discord API/dependenciler ile uyumlu olmayabilir.
> - Kodlar eğitim/örnek amaçlı paylaşılmıştır. Kendi sunucunuzda kullanmadan önce güncellemeler ve güvenlik kontrolleri yapmanız önerilir.
> - Discord.js v12 ve Node.js 12.x ile uyumludur. Daha yeni sürümlerde çalışmayabilir.

## Özellikler
- Ekonomi sistemi
- Eğlence ve oyun komutları
- Moderasyon araçları
- Seviye sistemi
- NSFW komutları
- Otomatik rol, mod-log, DM log, küfür ve reklam engel sistemleri

## Kurulum
1. **Depoyu klonlayın:**
   ```bash
   git clone https://github.com/kullanici/devrimpri.git
   cd devrimpri
   ```
2. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```
3. **Bot tokenınızı ayarlayın:**
   - Proje kök dizinine `.env` dosyası oluşturun ve içine şunu yazın:
     ```env
     token=YOUR_DISCORD_BOT_TOKEN
     ```
   - `.env` dosyasını asla public olarak paylaşmayın!
4. **Botu başlatın:**
   ```bash
   npm start
   ```

## Yapılandırma
- `ayarlar.json` dosyasından prefix ve sahip ID'sini değiştirebilirsiniz.
- Komutlar `komutlar/` klasöründe, eventler `events/` klasöründedir.

## Katkı & Lisans
MIT Lisansı ile lisanslanmıştır. Katkı yapmak serbesttir, ancak modern Discord API'si ile uyumluluk için kodun güncellenmesi gerekir.

---

**Not:**
- Proje 4 yıl öncesine ait olduğu için, Discord.js ve diğer bağımlılıkların API değişiklikleri nedeniyle bazı komutlar veya özellikler çalışmayabilir.
- Sorun yaşarsanız, bağımlılıkları eski sürümlerde tutmaya dikkat edin veya kodu güncelleyerek kullanın. 