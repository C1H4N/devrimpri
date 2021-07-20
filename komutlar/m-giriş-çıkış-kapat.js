const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message, args) => {
  if (!message.member.hasPermission("ADMINISTRATOR"))
    return message.inlineReply(
      `<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olmalısın!`
    );
  
  

  if (db.has(`gçkanal_${message.guild.id}`) === false) {
    const embed = new Discord.MessageEmbed()
      .setDescription(`<a:cred:856883111210909736> **Giriş-Çıkış sistemi zaten ayarlanmamış!**\n<a:conay:856883094907912223> **Ayarlamak için:** \`.giriş-çıkış-ayarla #kanal\``)
      .setColor("#2b00ff")

    
    message.channel.send(embed);
    return;
  }
  db.delete(`gçkanal_${message.guild.id}`);

  const embed = new Discord.MessageEmbed()
    .setDescription(`<a:conay:856883094907912223> **Giriş-Çıkış sistemi başarıyla sıfırlandı!**`)
    .setColor("#2b00ff")

  message.channel.send(embed);
  return;
};
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["giriş-çıkış-sıfırla","gç-kapat","GÇ-KAPAT","gç-sıfırla","GÇ-SIFIRLA"],
  permLevel: 0
};

exports.help = {
  name: 'giriş-çıkış-kapat',
  description: 'Hacked By Error Bot',
  usage: 'hackle'
};