const Discord = require('discord.js');
const db = require('quick.db')
const Spectrum = new Set();
exports.run = (client, message, args) => { 

 if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 

if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olmalısın.`);
 const rol = db.fetch(`ototagg${message.guild.id}`)  
const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:cred:856883111210909736> **Ototag Sistemi zaten kapalı!**\n<a:conay:856883094907912223> **Ayarlamak için:** \`.ototag-ayarla <tag> #kanal\``)
 if(!rol) return message.inlineReply(embedd)
 
 const embeddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **Ototag Sistemi başarılı bir şekilde kapatıldı.**\n<a:conay:856883094907912223> **Açmak için**: \`.ototag-ayarla <tag> #kanal\``)
  message.inlineReply(embeddd)

 
  db.delete(`ototagg${message.guild.id}`)  
  db.delete(`ototagK_${message.guild.id}`) 
  db.delete(`ototM_${message.guild.id}`)  
};
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["OTOTAG-KAPAT","ototag-sıfırla","ototagkapat","oto-tag-sıfırla","ototagsıfırla"],
  permLevel: 2
};

exports.help = {
  name: "ototag-kapat",
  description: "Oylama yapmanızı sağlamaktadır.",
  usage: "!oylama <oylamaismi>"
};