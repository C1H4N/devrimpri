const discord = require('discord.js')
const db = require('quick.db')

exports.run = async(client, message, args) => {

  if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olmalısın!`);

if(args[0] === "sıfırla") {
const sıfırlandı = new discord.MessageEmbed()


.setColor('2b00ff')
.setDescription(`<a:conay:856883094907912223> **Kayıt olunca otomatik alınacak rol sıfırlandı!** `)


message.channel.send(sıfırlandı)
db.delete(`alınacakrol_${message.guild.id}`)
return;
}

let rol = message.mentions.roles.first();   
if (!rol) {
  const ayarlanmadı = new discord.MessageEmbed()


.setColor('2b00ff')
.setDescription(`<a:cred:856883111210909736> **Kayıt olunca alınacak rolü belirtmeyi unuttunuz!**\n<a:conay:856883094907912223> **Doğru kullanım:** \`.alınacak-rol @rol\` `)


message.channel.send(ayarlanmadı)
}
db.set(`alınacakrol_${message.guild.id}`, rol.id)
const ayarlandı = new discord.MessageEmbed()
 

.setColor('2b00ff')
.setDescription(`<a:conay:856883094907912223> **Kayıt olunca otomatik alınacak rol** ${rol} **olarak ayarlandı!** `)


message.channel.send(ayarlandı)
  
}
exports.conf = {
  enabled: true,
  guildonly: false,
  aliases: ['alınacakrol','a-rol',"ALINACAK-ROL","ALINACAKROL"],
  permlevel: 0
}
exports.help = {
  name: 'alınacak-rol',
  description: 'Kayıt Olunca Alınacak Rolü Ayarlar',
  usage: '!alınacak-rol @rol'
}