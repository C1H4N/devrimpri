 const Discord = require('discord.js')
var steam = require('steam-provider')
const Spectrum = new Set();
var provider = new steam.SteamProvider();

exports.run = (client, message, args) => {
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 
    let game = args[0]

    const hatali = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription("<a:cred:856883111210909736> **Lütfen steamde olan bir oyunun adını yazın.**\n<a:conay:856883094907912223> **Doğru kullanım:** `.steam PUBG`")
    if (!game) return message.reply(hatali)
    provider.search(game).then(result => {
    provider.detail(result[0].id, "turkey", "tr").then(results => {
        console.log(results)
let i = (results.otherData.metacritic)
    const embed = new Discord.MessageEmbed()

  .setColor("#2b00ff")
    .setTitle(result[0].name)
    .setImage(results.otherData.imageUrl)
   
    .addField('<a:conay:856883094907912223> Fiyatı', `Normal: ${results.priceData.initialPrice}TL
İndirimli: ${results.priceData.finalPrice}TL`, true)
    .addField('<a:conay:856883094907912223> Platformlar', results.otherData.platforms, true)
    .addField('<a:conay:856883094907912223> Metacritic Puanı', `${i ? i : 'Puan yok'}`, true)
    .addField('<a:conay:856883094907912223> Geliştiricileri', results.otherData.developer, true)
    .addField('<a:conay:856883094907912223> Yayımcıları', results.otherData.publisher,true)
 .addField('<a:conay:856883094907912223> Türleri', results.genres)
  .setColor("#2b00ff")
   
    message.channel.send(embed).catch(e => {
        console.log(e)
        message.reply('Hata Olustu Yada `' + game + '` Adlı Oyun Bulunamadı')
    })
})
})
}

exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ['steam',"STEAM"],
  permLevel: 0
};

exports.help = {
  name: 'steamfiyat',
  description: 'Aradağınız oyunun steamdaki fiyatına bakmanızı sağlar',
  usage: '.steamfiyat PUBG'
};