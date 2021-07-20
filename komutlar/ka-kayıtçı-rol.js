const discord = require('discord.js')
const db = require('quick.db')

exports.run = async(client, message, args) => {

  if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olmalısın`);

if(args[0] === "sıfırla") {
const sıfırlandı = new discord.MessageEmbed()


.setColor('2b00ff')
.setDescription(`<a:conay:856883094907912223> **Ayarladığınız kayıtçı rolü başarıyla sıfırlandı!** `)


message.channel.send(sıfırlandı)
db.delete(`kayıtçırol_${message.guild.id}`)
return;
}

let rol = message.mentions.roles.first();   
if (!rol) {
  const ayarlanmadı = new discord.MessageEmbed()
 

.setColor('2b00ff')
.setDescription(`<a:cred:856883111210909736> **Ayarlayacağınız kayıtçı rolünü belirtmeyi unuttunuz!**\n<a:conay:856883094907912223> **Doğru kullanım:** \`.kayıtçı-rol @rol\` `)


message.channel.send(ayarlanmadı)
}
db.set(`kayıtçırol_${message.guild.id}`, rol.id)
const ayarlandı = new discord.MessageEmbed()
  

.setColor('2b00ff')
.setDescription(`<a:conay:856883094907912223> **Kayıt edecek rol** ${rol} **olarak ayarlandı!** `)


message.channel.send(ayarlandı)
  
}
exports.conf = {
  enabled: true,
  guildonly: false,
  aliases: ['kayıtçırol',"KAYITÇIROL","KAYITÇI-ROL","kayıtçı-rolü","KAYITÇI-ROLÜ"],
  permlevel: 0
}
exports.help = {
  name: 'kayıtçı-rol',
  description: 'kız rolünü ayarlar',
  usage: '!kız-rol @rol'
}