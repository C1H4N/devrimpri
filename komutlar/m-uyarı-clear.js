const dc = require("discord.js")
const db = require("quick.db")
const Spectrum = new Set();
exports.run = async(client, message, args) => {
let user = message.mentions.members.first();
    if(!message.member.hasPermission("ADMINISTRATOR")) return message.channel.send(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olmalısın.`)
   var hatalu = new dc.MessageEmbed()
 .setColor("#2b00ff")
.setDescription("<a:cred:856883111210909736> **Kimin uyarılarını temizlemek istediğini etiketlemedin!**\n\n<a:conay:856883094907912223> **Doğru kullanım:** `.uyarıları-temizle @cihan`")

    if(!user) message.channel.send(hatalu)

var uyariembed = new dc.MessageEmbed()
 .setColor("#2b00ff")
.setDescription(`<a:conay:856883094907912223> **Başarıyla** ${user}**'in uyarıları temizlendi!**`)
message.inlineReply(uyariembed)
db.delete(`uyarilar_${user.id}-${message.guild.id}`)
}
exports.conf = {
aliases: ["uyarılarısil","uyarıları-sil","uyarıları-temizle","UYARILARI-TEMİZLE","UYARILARI-SİL","CLEAR-WARNS","clear-warns","uyarı-sil"]
}
exports.help = {
    name: "clearwarns"
}