const Discord = require("discord.js");

exports.run = (client, message) => {
  let sunucu = new Discord.MessageEmbed()
    .setAuthor("Sunucu Bilgi", message.guild.iconURL())
    .setThumbnail(message.guild.iconURL())
  .setColor("2b00ff")
    .addField("<a:conay:856883094907912223> Sunucu İsmi", message.guild.name, true)
    .addField("<a:conay:856883094907912223> Sunucu ID", message.guild.id, true)
    .addField("<a:conay:856883094907912223> Sunucu Bölgesi", message.guild.region, true)
    
    .addField("<a:conay:856883094907912223> AFK Kanalı:", `${message.guild.afkChannel}`, true)
    
    .addField("<a:conay:856883094907912223> Oluşturma Tarihi:", message.guild.createdAt, false)
    
    
  return message.channel.send(sunucu);
};

module.exports.conf = {
  aliases: ["sunucubilgi","SUNUCUBİLGİ","SUNUCU-BİLGİ"],
  permLevel: 0,
  enabled: true,
  guildOnly: true
};

module.exports.help = {
  name: "sunucu-bilgi",
  description: "",
  usage: "sunucu-bilgi"
};
