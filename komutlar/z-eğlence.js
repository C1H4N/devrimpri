const Discord = require("discord.js");
const db = require("quick.db");
const ayarlar = require('../ayarlar.json');



exports.run = async (client, message, args) => {

let prefix = await require('quick.db').fetch(`prefix.${message.guild.id}`) || ayarlar.prefix
const eğlence = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setTitle("<a:WumpusWizard:853650931141181460> Eğlence Komutları <a:WumpusWizard:853650931141181460>")
.setTimestamp()

.setDescription(`**${prefix}aşk-ölçer** » Etiketlediğiniz kişiye karşı olan aşkını ölçer.\n**${prefix}ascii** » Yazdığınız metni Ascii art şeklinde yapar.\n**${prefix}hackle** » Etiketlediğiniz kişiyi hackler.\n**${prefix}hapishane** » Etiketlediğiniz kişiye hapis efekti verir.\n**${prefix}kaçcm** » Malafatınızın uzunluğunu söyler.\n**${prefix}öp** » Belirttiğiniz kullanıcıyı öpersiniz.\n**${prefix}pet** » Etkiketlediğiniz kişiyi okşar.\n**${prefix}tokat** » Belirttiğiniz kişiye tokat atar.\n**${prefix}wasted** » Etiketlediğiniz kişiye wasted efekti verir.`)

message.channel.send(eğlence)
}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["EĞLENCE","fun","FUN"],
  permLevel: 0
};

exports.help = {
  name: 'eğlence',
  description: 'Hediye Alırsınız',
  usage: 'hediye-ver'
};