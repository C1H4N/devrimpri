const Discord = require("discord.js");
const ayarlar = require('../ayarlar.json')
const gplay = require('google-play-scraper')
const Spectrum = new Set();
exports.run = function(client, message, args) {
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 
  var prefix = ayarlar.prefix
 
  const  uyg = args.join(' ')
 
        if (!uyg) return message.inlineReply("<a:cred:856883111210909736> **Bir Uygulama İsmi Girmeyi Unuttun!**")
        if (uyg) {
         
                gplay.search({
                lang: 'tr',
                term: uyg,
                country: 'tr',
                fullDetail: true
                 
           
                 
            }).then((x) => {      
                const game = x[0]
               
                var bymayfe = game.editorsChoice
               
                if(bymayfe === true) {
                bymayfe = "Editörün Seçimi"
                } else {
                  bymayfe = "Değil"                  
                }
               
                const gameEmbed = new Discord.MessageEmbed()
                    .setTitle(game.title)
                    .addField("<a:conay:856883094907912223> Puan: ", game.scoreText, true)
                    .addField("<a:conay:856883094907912223> Fiyat: ", game.priceText, true)
                    .addField("<a:conay:856883094907912223> İndirilme: ", game.installs, true)
                    .addField("<a:conay:856883094907912223> Geliştirici: ", game.developer, true)
                    .addField("<a:conay:856883094907912223> Editörün Seçimi mi ?: ", bymayfe, true)
                    .setThumbnail(game.icon)
                    
                    .setColor('#2b00ff')

                return message.channel.send(gameEmbed)
            })
        }
}
       
 
 
 
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["play-store","PLAYSTORE"],
  permLevel: 0
};
 
exports.help = {
  name: "playstore",
  description: "Google Play'den Arama Yapar",
  usage: "playstore"
};
 