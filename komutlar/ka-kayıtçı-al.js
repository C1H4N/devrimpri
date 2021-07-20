const discord = require('discord.js')
const db = require('quick.db')

exports.run = async(client, message, args) => {
if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olmalısın!`);
let kayıtçı = db.fetch(`kayıtçırol_${message.guild.id}`)
let member = message.mentions.members.first();
if (!member) return message.channel.send(`<a:cred:856883111210909736> **Kayıtçı rolünu alacağınız kullanıcıyı belirtmeyi unuttunuz!**\n<a:conay:856883094907912223> **Doğru kullanım:** \`.kayıtçı-al @kullanıcı\` `)

member.roles.remove(kayıtçı)

const ayarlandı = new discord.MessageEmbed()
 

.setColor('2b00ff')
.setDescription(`<a:conay:856883094907912223> ${member} **adlı kullanıcıdan kayıtçı rolü alındı!** `)


message.channel.send(ayarlandı)
 db.delete(`kayıtsayı_${member.id}`) 
}
exports.conf = {
  enabled: true,
  guildonly: false,
  aliases: ['kayıtçıal',"KAYITÇI-AL","KAYITÇIAL"],
  permlevel: 0
}
exports.help = {
  name: 'kayıtçı-al',
  description: 'kayıtçı rolü verir',
  usage: '!kayıtçı-ver @kullanıcı'
}