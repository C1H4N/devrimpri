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
if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için "\`Yönetici\`" yetkisine sahip olmalısın.`);
      const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:cred:856883111210909736> **Bu özellik bu kanalda zaten açık!**\n<a:conay:856883094907912223> **Kapatmak istersen:** \`.küfür-kapat\``)
const embeddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **Bu özellik bu kanalda başarıyla açıldı.**\n<a:conay:856883094907912223> **Kapatmak istersen** \`.küfür-kapat\` **yazabilirsin.**`)
  
  if (db.fetch(`küfürE_${message.channel.id}`)) {
  return message.inlineReply(embedd)
}

  db.set(`küfürE_${message.channel.id}`, "aktif")
  message.inlineReply(embeddd)
};
exports.conf = {
  enabled: true,  
  guildOnly: false, 
  aliases: ['küfür','küfür-aç',"KÜFÜR","KÜFÜR-AÇ","KÜFÜRAÇ"], 
  permLevel: 3
};

exports.help = {
  name: 'küfüraç',
  description: 'sayaç', 
  usage: 'sayaç'
};
