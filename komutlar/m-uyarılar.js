const dc = require("discord.js")
const db = require("quick.db")
const Spectrum = new Set();


exports.run = async(client, message, args) => {
if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }

let user = message.mentions.members.first();
if(!message.member.hasPermission("ADMINISTRATOR")) return message.channel.send(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olmalısın.`)
var hatalu = new dc.MessageEmbed()
 .setColor("#2b00ff")
.setDescription("<a:cred:856883111210909736> **Kimin uyarılarına bakmak istediğini etiketlemedin!**\n\n<a:conay:856883094907912223> **Doğru kullanım:** `.uyarılar @cihan`")
if(!user) message.channel.send(hatalu)


let i = db.get(`uyarilar_${user.id}-${message.guild.id}`)


var uyariembed = new dc.MessageEmbed()
 .setColor("#2b00ff")
.setDescription(`<a:conay:856883094907912223> ${user}'in **${i ? i : '0'} uyarısı** bulunmakta!`)
message.inlineReply(uyariembed)
}
exports.conf = {
aliases: ["uyarılar"]
}
exports.help = {
    name: "warns"
}