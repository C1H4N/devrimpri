const Discord = require("discord.js");
const db = require("quick.db");
const ayarlar = require('../ayarlar.json');

exports.run = async (client, message, args) => {

let prefix = await require('quick.db').fetch(`prefix.${message.guild.id}`) || ayarlar.prefix
if (message.channel.nsfw === true) {
const eğlence = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setTitle("<a:speed:695605126345523213> NSFW Komutları <a:speed:695605126345523213>")
 .setTimestamp()

.setDescription(`\n**${prefix}4k** » Rastgele 4K NSFW fotoğrafı gösterir.\n**${prefix}anal** » Rastgele Gif veya fotoğraf sevişmelerini gösterir.\n**${prefix}ass** » Rastgele ass fotoğrafları gösterir.\n**${prefix}boobs** » Rastgele Boobs gösterir.\n**${prefix}hentai** » Rastgele Anime sevişmeleri gösterir.\n**${prefix}pgif** » Rastgele Porno Gifi gösterir.\n**${prefix}pussy** » Rastgele pussy fotoğrafı gösterir.\n**${prefix}thigh** » Rastgele tayt fotoğrafı gösterir.`)

message.channel.send(eğlence)
}
else {
    const nsfw = new Discord.MessageEmbed()
.setColor("#2b00ff")


.setDescription(`<a:cred:856883111210909736> **NSFW** Olarak **işaretlenmemiş** kanallarda bu komutu **çalıştıramazsın!**
`)

message.channel.send(nsfw)
  }
}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["NSFW"],
  permLevel: 0
};

exports.help = {
  name: 'nsfw',
  description: 'Hediye Alırsınız',
  usage: 'hediye-ver'
};