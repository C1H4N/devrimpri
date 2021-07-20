const Discord = require("discord.js");
const db = require("quick.db");
const ayarlar = require('../ayarlar.json');



exports.run = async (client, message, args) => {

let prefix = await require('quick.db').fetch(`prefix.${message.guild.id}`) || ayarlar.prefix
const eğlence = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setTitle("<a:para:842060081951408128> Ekonomi Komutları <a:para:842060081951408128>")


.setDescription(`**${prefix}banka** » Paranızı ve işlemleri görüntüleyebilirsiniz.\n**${prefix}bet** » Çeşitli renkler ile bet oynayarak paranızı katlayabilirsiniz.\n**${prefix}çanta** » Çantanızdaki eşyaları görüntüleyebilirsiniz.\n**${prefix}çal** » Etiketlediğiniz arkadaşınızdan para çalabilirsiniz.\n**${prefix}çalış** » Çalışıp para kazanabilirsiniz.\n**${prefix}depozito** » Paranızı bankaya yatırabilirsiniz.\n**${prefix}düello** » Etiketlediğinizz arkadaşınızla düello atarak para kazanabilirsiniz.\n**${prefix}gönder** » Kendi paranızdan başkasına para gönderebilirsiniz.\n**${prefix}günlük** » Günlük paranızı alabilirsiniz.\n**${prefix}kasa-aç** » Çeşitli kasalar açabilirsiniz.\n**${prefix}kasalar** » Tüm kasaları görüntüleyebilirsiniz.\n**${prefix}kullan** » Etkileşimli eşyalar ile çeşitli şekilde para kazanabilirsiniz.\n**${prefix}market** » Alabileceğiniz eşyaları görüntüleyebilirsiniz.\n**${prefix}sat** » Çantanızda olan eşyaları satabilirsiniz.\n**${prefix}satın-al** » Marketten eşyalar satın alabilirsiniz.\n**${prefix}slot** » Slots oynayarak paranızı katlayabilirsiniz.\n**${prefix}param** » Toplam paranıza bakabilirsiniz.\n**${prefix}para-çek** » Bankanızdan para çekebilirsiniz.\n**${prefix}şans** » Şans puanınızı artırabilirsiniz.\n**${prefix}zenginler** » En çok parası olan kullanıcıları listeler.`)

message.channel.send(eğlence)
}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["EKONOMİ","economy","ECONOMY"],
  permLevel: 0
};

exports.help = {
  name: 'ekonomi',
  description: 'Hediye Alırsınız',
  usage: 'hediye-ver'
};