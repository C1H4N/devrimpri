const Discord = require("discord.js");
const db = require("quick.db");
const ayarlar = require('../ayarlar.json');

exports.run = async (client, message, args) => {
let prefix = await require('quick.db').fetch(`prefix.${message.guild.id}`) || ayarlar.prefix
const eğlence = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setTitle("<a:dkitap:811924649407021066> Bağlantılar")
.setDescription(`\n<a:conay:856883094907912223> [**Sunucuna Ekle**](https://discord.com/oauth2/authorize?client_id=801130479201157192&scope=bot&permissions=8)\n\n<a:conay:856883094907912223> [**Destek Sunucusu**](https://discord.gg/ogrencininsesi)`)

message.channel.send(eğlence)
}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["LİNKLER","davet","DAVET"],
  permLevel: 0
};

exports.help = {
  name: 'linkler',
  description: 'Hediye Alırsınız',
  usage: 'hediye-ver'
};