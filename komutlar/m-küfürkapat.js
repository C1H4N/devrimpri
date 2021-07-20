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
const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:cred:856883111210909736> **Bu özellik bu kanalda zaten kapalı!**\n<a:conay:856883094907912223> **Açmak istersen:** \`.küfür-aç\``)
const embeddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **Bu özellik bu kanalda başarıyla kapatıldı.**\n<a:conay:856883094907912223> **Açmak istersen:** \`.küfür-aç\``)
      if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için "\`Yönetici\`" yetkisine sahip olmalısın.`);
  if (!db.fetch(`küfürE_${message.channel.id}`)) {
  return message.inlineReply(embedd)
}
  db.delete(`küfürE_${message.channel.id}`)
  message.inlineReply(embeddd)
};
exports.conf = {
  enabled: true,  
  guildOnly: false, 
  aliases: ['küfürkapa','küfür-kapat',"KÜFÜR-KAPAT","KÜFÜRKAPAT","KÜFÜRKAPA"], 
  permLevel: 3
};

exports.help = {
  name: 'küfürkapat',
  description: 'sayaç', 
  usage: 'sayaç'
};
