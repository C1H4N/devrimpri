const Discord = require("discord.js");
const db = require("quick.db");

const ayarlar = require('../ayarlar.json');

exports.run = async (client, message, args) => {
 
let prefix = await require('quick.db').fetch(`prefix.${message.guild.id}`) || ayarlar.prefix
const eğlence = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setTitle("<a:joined:802814683991900240> Kayıt Komutları <a:joined:802814683991900240>")
 .setTimestamp()

.setDescription(`**${prefix}erkek-rol** » Erkek rolünü ayarlarsınız.\n**${prefix}erkek-rol sıfırla** » Erkek rolünü sıfırlarsınız.\n**${prefix}kız-rol** » Kız rolünü ayarlarsınız.\n**${prefix}kız-rol sıfırla** » Kız rolünü sıfırlarsınız.\n**${prefix}alınacak-rol** » Kayıt olan kişiden alınacak rolü ayarlarsınız.\n**${prefix}alınacak-rol sıfırla** » Kayıt olunca alınacak rolü sıfırlarsınız.\n**${prefix}kayıt-kanal** » Kayıt kanalını ayarlarsınız.\n**${prefix}kayıt-kanal sıfırla** » Kayıt kanalını sıfırlarsınız.\n**${prefix}kayıtçı-rol** » Kayıtçı rolünü ayarlarsınız.\n**${prefix}kayıtçı-rol sıfırla** » Kayıtçı rolünü sıfırlarsınız.\n**${prefix}kayıtçı-ver** » Belirttiğiniz kişiye kayıt yetkisi verirsiniz.\n**${prefix}kayıtçı-al** » Belirttiğiniz kişiden kayıtçı yetkisini alırsınız.\n**${prefix}erkek @kullanıcı İsim Yaş** » Erkek olarak kayıt edersiniz.\n**${prefix}kız @kullanıcı İsim Yaş** » Kız olarak kayıt edersiniz.`)

message.channel.send(eğlence)
}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["kayıt","KAYIT","KAYİT"],
  permLevel: 0
};

exports.help = {
  name: 'kayit',
  description: 'Hediye Alırsınız',
  usage: 'hediye-ver'
};