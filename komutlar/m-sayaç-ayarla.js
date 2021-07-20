const Discord = require('discord.js');
const db = require('quick.db')
exports.run = async (client, message, args) => { 
const fynx = require("../ayarlar.json");
let prefix = await db.fetch(`prefix.${message.guild.id}`) || fynx.prefix   
let kanal = message.mentions.channels.first() 
let sayı = args[1]
let kalan = args[1] - message.guild.memberCount
if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> **Bu komutu kullanabilmek için** "\`Yönetici\`" **yetkisine sahip olmalısın.**`);
 const embeddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:cred:856883111210909736> **Lütfen Bir Kanal Belirt!**\n\n**<a:conay:856883094907912223> Doğru Kullanım:** \`${prefix}sayaç-ayarla #kanal <sayı>\``)
 if(!kanal) return message.inlineReply(embeddd)
  const eembedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:cred:856883111210909736> **Belirttiğin sayı çok küçük veya zaten o sayıya ulaşmışsın!**\n\n<a:conay:856883094907912223> **Örnek Kullanım:** \`${prefix}sayaç-ayarla #kanal <sayı>\``)
 if(isNaN(args[1])) return message.inlineReply(eembedd)
 
 if(message.guild.memberCount > args[1]) return message.inlineReply(eembedd)
const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> Sayaç Sistemi aktif edildi.\n<a:conay:856883094907912223> Hedef **${args[1]}** olarak ayarlandı!\n<a:conay:856883094907912223> Sayaç kanalı **${kanal}** olarak ayarlandı!\n<a:conay:856883094907912223> ${args[1]} kişi olmaya **${kalan}** kişi kaldı!\n<a:conay:856883094907912223> Kapatmak için **${prefix}sayaç-kapat**`)
 
  message.inlineReply(embedd)

  
  db.set(`sayacK_${message.guild.id}`, kanal.id)  
  db.set(`sayacS_${message.guild.id}`, sayı) 
};

exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ["sayaç-ayarla","SAYAÇ","SAYAÇ-AYARLA","sayaç"],
  permLevel: 3
};

exports.help = {
  name: 'sayaçayarla',
  description: 'güncel sor',
  usage: 'sor <soru>'
};