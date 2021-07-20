const Discord = require("discord.js");
const db = require("quick.db");

const ayarlar = require('../ayarlar.json');

exports.run = async (client, message, args) => {
 
let prefix = await require('quick.db').fetch(`prefix.${message.guild.id}`) || ayarlar.prefix
const eğlence = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setTitle("<a:speed:695605126345523213> Level Komutları <a:speed:695605126345523213>")
 .setTimestamp()

.setDescription(`**${prefix}level-sistemi** » Sunucuda level sistemini açıp kapatabilirsiniz.\n**${prefix}rank** » Rank kartınızı görüntülersiniz.\n**${prefix}rep** » Başkasına popülerlik puanı verebilirsiniz.\n**${prefix}popülerlik** » Popülerlik puanınızı görüntüleyebilirsiniz.`)

message.channel.send(eğlence)
}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["SEVİYE","level","LEVEL"],
  permLevel: 0
};

exports.help = {
  name: 'seviye',
  description: 'Hediye Alırsınız',
  usage: 'hediye-ver'
};