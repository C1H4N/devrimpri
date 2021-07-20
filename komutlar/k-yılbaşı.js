const Discord = require("discord.js");
const ms = require("parse-ms");
const Spectrum = new Set();
exports.run = async (client, message, args) => {

if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 

  let yilbasi = new Date("2022-01-01 00:00:00");
  let zaman = ms(yilbasi - Date.now());
const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`**Yılbaşına:**\n\n<a:conay:856883094907912223>**${zaman.days}** gün,\n\n<a:conay:856883094907912223>**${zaman.hours}** saat,\n\n<a:conay:856883094907912223>**${zaman.minutes}** dakika,\n\n<a:conay:856883094907912223>**${zaman.seconds}** saniye var!`)
return message.inlineReply(embedd);
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["YILBAŞI","yıl-başı"],
  permLevel: 0
};

exports.help = {
  name: 'yılbaşı',
  description: 'Hediye Alırsınız',
  usage: 'hediye-ver'
};