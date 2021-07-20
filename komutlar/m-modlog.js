const Discord = require('discord.js')
const db = require('quick.db')
const Spectrum = new Set();
const ayarlar = require('../ayarlar.json');

exports.run = async(client, message, args) => {
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 
  const prefix = ayarlar.prefix;
  if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> **Bu komutu kullanabilmek için** \`Yönetici\` **yetkisine sahip olmalısın.**`);

let logk = message.mentions.channels.first();
let logkanal = await db.fetch(`log_${message.guild.id}`)
  const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:cred:856883111210909736> **Modlog kanalı zaten ayarlı değil!**\n<a:conay:856883094907912223> **Ayarlamak için:** \`.modlog #kanal\``)
  if (args[0] === "sıfırla" || args[0] === "kapat") {
const embeddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **ModLog Kanalı başarıyla sıfırlandı.**\n<a:conay:856883094907912223> **Ayarlamak için:** \`.modlog #kanal\``)
    if(!logkanal) return message.inlineReply(embedd);
    db.delete(`log_${message.guild.id}`)
   message.inlineReply(embeddd);
  
    return
  }
  const embedddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:cred:856883111210909736> **Bir modlog kanalı belirtmeyi unuttun!**\n<a:conay:856883094907912223> **Ayarlamak için:** \`.modlog #kanal\``)
if (!logk) return message.inlineReply(embedddd);

db.set(`log_${message.guild.id}`, logk.id)
const embedddddddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **Mod-Log kanalı başarıyla ${logk} olarak ayarlandı\n<a:conay:856883094907912223> **Kapatmak için:** ${prefix}mod-log kapat**`)
message.inlineReply(embedddddddd);


};

exports.conf = {
  enabled: true, 
  guildOnly: false, 
   aliases: ['modlog',"MODLOG","mod-log"],
  permLevel: 3, 
};

exports.help = {
  name: 'modlog',
  category: 'kullanıcı',
  description: 'Yardım Menüsü.',
   usage:'!moderasyon'
}