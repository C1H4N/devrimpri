const Discord = require("discord.js"),
client = new Discord.Client();
const Spectrum = new Set();
const db = require('quick.db')
module.exports.run = async (client, message, args) => {
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }

  let a = db.fetch(`para_${message.author.id}`)
  
  let kişi = message.mentions.users.first()

  let miktar = args[1]
  const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription('<a:cred:856883111210909736> **Bir kişi etiketlemelisin!**\n<a:conay:856883094907912223> **Doğru kullanım:** `.gönder @cihan <miktar>`')
 const embeddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription('<a:cred:856883111210909736> **Bir miktar girmelisin!**\n<a:conay:856883094907912223> **Doğru kullanım:** `.gönder @cihan <miktar>`')
 const embddedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription('<a:cred:856883111210909736> **Bir miktar girmelisin!**\n<a:conay:856883094907912223> **Doğru kullanım:** `.gönder @cihan <miktar>`')
 const embdddedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription('<a:cred:856883111210909736> **Kendine para gönderemezsin!**')
 const embddddedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription('<a:cred:856883111210909736> **Botlara para gönderemezsin!**')
 const embedddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription('<a:cred:856883111210909736> **Yeterli paraya sahip değilsin!**')
const edmbedddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> <@${message.author.id}>, başarıyla **${kişi.username}** kullanıcısına **${miktar}**<a:devrimcoins:814390419030147122> gönderdin!`)
  if(!kişi) return message.inlineReply(embedd)
  
  if(!miktar) return message.inlineReply(embeddd)
  
  if(isNaN(miktar)) return message.inlineReply(embddedd)
  
  if(kişi.id === message.author.id) return message.inlineReply(embdddedd)
  
  if(kişi.bot) return message.inlineReply(embddddedd)
  
  if(miktar > a) return message.inlineReply(embedddd)
  
  message.inlineReply(edmbedddd)
  db.add(`para_${kişi.id}`, miktar)
  db.add(`para_${message.author.id}`, -miktar)
  db.add(`paragonderme_${message.author.id}`, 1)
  db.add(`paraalma_${kişi.id}`, 1)
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["GÖNDER","SEND","send","sent","SENT"],
  permLevel: 0
};
exports.help = {
  name: 'gönder',
  description: '',
  usage: 'alkış'
};