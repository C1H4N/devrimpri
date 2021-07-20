const discord = require('discord.js')
const db = require('quick.db')

exports.run = async(client, message, args) => {

  if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olmalısın!`);

if(args[0] === "sıfırla") {
const sıfırlandı = new discord.MessageEMbed()

.setColor('2b00ff')
.setDescription(`<a:conay:856883094907912223> **Ayarladığınız kız rolü başarıyla sıfırlandı!**`)

message.channel.send(sıfırlandı)
db.delete(`kızrol_${message.guild.id}`)
return;
}

let rol = message.mentions.roles.first();   
if (!rol) {
  const ayarlanmadı = new discord.MessageEmbed()

.setColor('2b00ff')
.setDescription(`<a:cred:856883111210909736> **Ayarlayacağınız kız rolünü belirtmeyi unuttunuz!**\n<a:conay:856883094907912223> **Doğru kullanım:** \`.kız-rol @rol\` `)

message.channel.send(ayarlanmadı)
}
db.set(`kızrol_${message.guild.id}`, rol.id)
const ayarlandı = new discord.MessageEmbed()

.setColor('2b00ff')
.setDescription(`<a:conay:856883094907912223> **Kız rolü başarıyla** ${rol} **olarak ayarlandı!** `)

message.channel.send(ayarlandı)
  
}
exports.conf = {
  enabled: true,
  guildonly: false,
  aliases: ['kızrol', "KIZROL","KIZ-ROL","KIZROLÜ","KIZ-ROLÜ","kız-rolü","kızrolü"],
  permlevel: 0
}
exports.help = {
  name: 'kız-rol',
  description: 'kız rolünü ayarlar',
  usage: '!kız-rol @rol'
}