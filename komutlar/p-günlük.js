const Discord = require('discord.js');
const db = require('quick.db')
const Spectrum = new Set();
const bt = require('best-tools');
const ms = require('parse-ms')
exports.run = async(client, message) => {
   if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }
let süre = await db.fetch(`günlük-kullanım_${message.author.id}`)
  let günlükhediye = (bt.rastgele("2000", "pozitif"))
  let gün = 86400000 
  
  if (süre !== null && gün - (Date.now() - süre) > 0) {
        let time = ms(gün - (Date.now() - süre));
  const embedddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:cred:856883111210909736> Günlük ödülünü önceden almışsın.\n\n<a:conay:856883094907912223> Günlük hediye almana:\n<a:onn:695179974663078009> **${time.hours}** Saat, **${time.minutes}** Dakika, **${time.seconds}** Saniye Kaldı!`)
    message.inlineReply(embedddd)
  return
  }
const embeddddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **Tebrikler günlük ödülünü aldın!**\n<a:conay:856883094907912223> **${günlükhediye}**<a:devrimcoins:814390419030147122> **kazandın!**`)

      message.inlineReply(embeddddd)

db.set(`günlük-kullanım_${message.author.id}`, Date.now())


  db.add(`para_${message.author.id}`, günlükhediye)
 
    
 };

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["GÜNLÜK","DAİLY","daily"],
  permLevel: 0
};

exports.help = {
  name: 'günlük',
  description: '',
  usage: 'alkış'
};