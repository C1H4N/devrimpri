const Discord = require('discord.js');
const db = require('quick.db')
exports.run = (client, message, args) => { 

if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> **Bu komutu kullanabilmek için** "\`Yönetici\`" **yetkisine sahip olmalısın.**`);
 const rol = db.fetch(`sayacS_${message.guild.id}`)  
const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:cred:856883111210909736> **Sayaç sistemi zaten kapalı!**\n\n<a:conay:856883094907912223> **Açmak için:** \`.sayaç-ayarla #kanal <sayı>\``)
 if(!rol) return message.inlineReply(embedd)
 const eembedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **Sayaç başarılı bir şekilde kapatıldı.**\n\n<a:conay:856883094907912223> **Açmak için:** \`.sayaç-ayarla #kanal <sayı>\``)
 
  message.inlineReply(eembedd)

 
  db.delete(`sayacS_${message.guild.id}`)  
  db.delete(`sayacK_${message.guild.id}`)  
  db.delete(`sayacBB_${message.guild.id}`) 
  db.delete(`sayacHG_${message.guild.id}`)  
};
exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ["sayaç-kapat","sayaç-sıfırla","sayaçsıfırla","SAYAÇ-KAPAT","SAYAÇKAPAT","sayaç-kapa","sayaçkapa"],
  permLevel: 3
};

exports.help = {
  name: 'sayaçkapat',
  description: 'güncel sor',
  usage: 'sor <soru>'
};