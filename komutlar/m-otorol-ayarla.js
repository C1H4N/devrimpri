const Discord = require('discord.js');
const db = require('quick.db')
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

let prefix = "."    
let rol = message.mentions.roles.first() 
let kanal = message.mentions.channels.first()
if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olmalısın.`);
 const embeddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:cred:856883111210909736> **Lütfen bir rol ve kanal belirt!**\n<a:conay:856883094907912223> **Doğru Kullanım:** \`${prefix}otorol-ayarla @rol #kanal\`\n\n**Not**: **Otorolün çalışması için botun rolü, verilecek rolün üstünde olmalı yoksa rolü veremez!**`)
const embedddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:cred:856883111210909736> **Lütfen bir rol ve kanal belirt!**\n<a:conay:856883094907912223> **Doğru Kullanım:** \`${prefix}otorol-ayarla @rol #kanal\`\n\n**Not**: **Otorolün çalışması için botun rolü, verilecek rolün üstünde olmalı yoksa rolü veremez!**`)
 if(!rol) return message.inlineReply(embeddd)
 
 if(!kanal) return message.inlineReply(embedddd)
 const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> Otorol Sistemi aktif edildi.\n<a:conay:856883094907912223> Verilecek rol **${rol}** olarak ayarlandı!\n<a:conay:856883094907912223> Otorol kanalı **${kanal}** olarak ayarlandı!\n<a:conay:856883094907912223> Kapatmak için **${prefix}otorol-kapat**`)
  message.inlineReply(embedd)

 
  db.set(`otoRL_${message.guild.id}`, rol.id)  
  db.set(`otoRK_${message.guild.id}`, kanal.id) 
};
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["OTOROL","otorol"],
  permLevel: 2
};

exports.help = {
  name: "otorol-ayarla",
  description: "Oylama yapmanızı sağlamaktadır.",
  usage: "!oylama <oylamaismi>"
};