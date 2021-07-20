const discord = require('discord.js')
const db = require('quick.db')

exports.run = async(client, message, args) => {

  if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olmalısın!`);

if(args[0] === "sıfırla") {
const sıfırlandı = new discord.MessageEmbed()
 

.setColor('2b00ff')
.setDescription(`<a:conay:856883094907912223> **Kayıt olunacak kanal başarıyla sıfırlandı!** `)


message.channel.send(sıfırlandı)
db.delete(`kayıtkanal_${message.guild.id}`)
return;
}

let kanal = message.mentions.channels.first();   
if (!kanal) {
  const ayarlanmadı = new discord.MessageEmbed()
 

.setColor('2b00ff')
.setDescription(`<a:cred:856883111210909736> **Kayıt olunacak kanalı belirtmeyi unuttunuz!**\n<a:conay:856883094907912223> **Doğru kullanım:** \`.kayıt-kanal #kanal\``)


message.channel.send(ayarlanmadı)
}
db.set(`kayıtkanal_${message.guild.id}`, kanal.id)
const ayarlandı = new discord.MessageEmbed()
  

.setColor('2b00ff')
.setDescription(`<a:conay:856883094907912223> **Kayıt olunacak kanal** ${kanal} **olarak ayarlandı!** `)


message.channel.send(ayarlandı)
  
}
exports.conf = {
  enabled: true,
  guildonly: false,
  aliases: ['kayıtkanal', 'KAYIT-KANAL',"KAYITKANAL"],
  permlevel: 0
}
exports.help = {
  name: 'kayıt-kanal',
  description: 'Kayıt Olunacak Kanalı Ayarlar',
  usage: '!kayıt-kanal #kanal'
}