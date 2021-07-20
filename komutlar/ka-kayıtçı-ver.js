const discord = require('discord.js')
const db = require('quick.db')

exports.run = async(client, message, args) => {
if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olmalısın!`);
let kayıtçı = db.fetch(`kayıtçırol_${message.guild.id}`)
let member = message.mentions.members.first();
if (!kayıtçı) return message.inlineReply(`<a:cred:856883111210909736> **Kayıtçı rolünü ayarlanmadığı için komut kullanamaz!** `)
if (!member) return message.inlineReply(`<a:cred:856883111210909736> **Kayıtçı rolü vereceğiniz kullanıyı belirtmeyi unuttunuz!**\n<a:conay:856883094907912223> **Doğru kullanım:** \`.kayıtçı-ver @kullanıcı\` `)

member.roles.add(kayıtçı)
const ayarlandı = new discord.MessageEmbed()

.setColor('2b00ff')
.setDescription(`<a:conay:856883094907912223> ${member} **adlı kullanıcıya kayıtçı rolü verildi!** `)

message.channel.send(ayarlandı)
 db.set(`kayıtsayı_${member.id}`, 1) 
}
exports.conf = {
  enabled: true,
  guildonly: false,
  aliases: ['kayıtçıver',"KAYITÇI-VER","KAYITÇIVER","kayıtcı-ver","kayitci-ver"],
  permlevel: 0
}
exports.help = {
  name: 'kayıtçı-ver',
  description: 'kayıtçı rolü verir',
  usage: '!kayıtçı-ver @kullanıcı'
}