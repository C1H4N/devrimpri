const Discord = require("discord.js");
const qdb = require("quick.db");
exports.run = async (client, message, args) => {
if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olmalısın.`);
  if (!args[0] /*|| args[0] !== "sıfırla" || args[0] !== "ayarla"*/)
    return message.channel.send(
      new Discord.MessageEmbed()
        .setColor("2b00ff")
        .setDescription(
          "<a:cred:856883111210909736> Bir seçenek belirtmeniz gerekiyor!\n<a:conay:856883094907912223> `.yapay-zeka ayarla / .yapay-zeka sıfırla`"
        )
        
    );
  if (args[0] == "ayarla") {
    var kanal =
      message.mentions.channels.first() ||
      message.guild.channels.cache.get(args[1]);
    if (!kanal)
      return message.channel.send(
        new Discord.MessageEmbed()
          .setColor("2b00ff")
          .setDescription(
            "<a:cred:856883111210909736> Bir kanal belirtmeniz gerekiyor!\n<a:conay:856883094907912223> `.yapay-zeka ayarla #kanal`"
          )
          
      );
    qdb.set(`aichat_${message.guild.id}`, kanal.id);
    return message.channel.send(
      new Discord.MessageEmbed()
        .setColor("2b00ff")
        .setDescription(
          `<a:conay:856883094907912223> Yapay Zeka Sohbet Kanalı <#${kanal.id}> kanalına ayarlandı!`
        )
        
    );
  }
  if (args[0] == "sıfırla") {
    if (qdb.has(`aichat_${message.guild.id}`)) {
      qdb.delete(`aichat_${message.guild.id}`);
      return message.channel.send(
        new Discord.MessageEmbed()
          .setColor("2b00ff")
          .setDescription(`<a:conay:856883094907912223> **Yapay Zeka Sohbet Kanalı başarıyla sıfırlandı!**`)
          
      );
    }
    if (args[0] == "sıfırla") {
      if (qdb.has(`aichat_${message.guild.id}`)) {
        qdb.delete(`aichat_${message.guild.id}`);
        return message.channel.send(
          new Discord.MessageEmbed()
            .setColor("2b00ff")
            .setDescription("<a:conay:856883094907912223> **Yapay zeka sohbet kanalı başarıyla sıfırlandı!**")
            
            
        );
      } else {
        return message.channel.send(
          new Discord.MessageEmbed()
            .setColor("2b00ff")
            .setDescription("<a:conay:856883094907912223> **Yapay zeka zaten ayarlanmamış!**")
            
            
        );
      }
    }
  }
};
module.exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["YAPAYZEKA","yapay-zeka","YAPAY-ZEKA"],
  permLevel: 3
};

module.exports.help = {
  name: 'yapayzeka',
  description: 'Ülkelerin bitcoin değerlerini gösterir',
  usage: 'bitcoin'
};