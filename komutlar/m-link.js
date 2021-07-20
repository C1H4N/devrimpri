const Discord = require('discord.js');
const db = require('quick.db');
const Spectrum = new Set();
exports.run = async(client, message, args) => {
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 
const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:cred:856883111210909736> **Link engeli ayarlamak için** \`.link aç\` \n<a:cred:856883111210909736> **Kapatmak istiyorsanız** \`.link kapat\` **yazabilirsiniz.**`)
  if (!message.member.hasPermission('ADMINISTRATOR')) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olman gerek.`)
  if (!args[0]) return message.inlineReply(embedd)
  
  
const embeddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:cred:856883111210909736> **Link engellemeyi ayarlamak için** \`.link aç\`\n<a:cred:856883111210909736> **Kapatmak istiyorsanız** \`.link kapat\` **yazabilirsiniz.**`)
  if (args[0] !== 'aç' && args[0] !== 'kapat') return message.inlineReply(embeddd)
  
  
const embedddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **Link engelleme başarıyla açıldı!**\n<a:conay:856883094907912223> **Kapatmak isterseniz:** \`.link kapat\``)
    if (args[0] == 'aç') {
    db.set(`reklamFiltre_${message.guild.id}`, 'acik')
    let i = await db.fetch(`reklamFiltre_${message.guild.id}`)
  message.inlineReply(embedddd)    
     
  } 

  if (args[0] == 'kapat') {
    const embeddddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:cred:856883111210909736> **Link engelleme zaten kapalı!**\n<a:conay:856883094907912223> **Açmak isterseniz:** \`.link aç\``)
    let üye = await db.fetch(`reklamFiltre_${message.guild.id}`)
    if (!üye) return message.inlineReply(embeddddd)
    
    
    db.delete(`reklamFiltre_${message.guild.id}`)
    const embedddddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **Link engelleme kapatıldı!**\n<a:conay:856883094907912223> **Açmak isterseniz:** \`.link aç\``)
    message.inlineReply(embedddddd)
  }
 
};


exports.conf = {
 enabled: true,
 guildOnly: false,
  aliases: ['link',"LİNK","link-engel","linkengel","LİNK-ENGEL"],
 permLevel: 2
};

exports.help = {
 name: 'reklam-engel',
 description: 'reklamm',
 usage: 'gkanal'
};