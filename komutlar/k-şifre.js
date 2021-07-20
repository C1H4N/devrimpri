const Discord = require('discord.js');
const ayarlar = require('../ayarlar.json')
const prefix = ayarlar.prefix
const Spectrum = new Set();
const generator = require('generate-password');
 
 
exports.run = function(client, message, args) {
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 
    var uzunluk = args.slice(0).join(' ');
 const embeddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:cred:856883111210909736> **Şifre oluşturmam için uzunluk belirtmeyi unuttun!**\n<a:conay:856883094907912223> **Doğru kullanım:** \`.şifre <uzunluk>\``)
    if (!uzunluk) return message.inlineReply(embeddd)
 
 
  var password = generator.generateMultiple(1, {
    length: uzunluk,
    uppercase: true
 
});
 const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription( `<a:conay:856883094907912223> **${uzunluk}**` + ' karakter uzunluğunda şifre: ' + `**${password}**`)
    message.inlineReply(embedd);
};  
 
exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ["ŞİFRE","PAROLA","parola"],
  permLevel: 0
};
 
exports.help = {
  name: 'şifre',
  description: 'Rastgele bir şifre oluşturur.',
  usage: 'şifre <uzunluk>'
};