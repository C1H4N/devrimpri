const discord = require('discord.js')
const db = require('quick.db')

exports.run = async(client, message, args) => {

let kanal = db.fetch(`kayıtkanal_${message.guild.id}`)
let alınacakrol = db.fetch(`alınacakrol_${message.guild.id}`)
let kızrol = db.fetch(`kızrol_${message.guild.id}`)
let kayıtçı = db.fetch(`kayıtçırol_${message.guild.id}`)
let kayıtsayı = db.fetch(`kayıtsayı_${message.author.id}`)
  
if(!message.member.roles.cache.has(kayıtçı)) return message.inlineReply(`<a:cred:856883111210909736> **Bu komutu kullanabilmek için \`Kayıtçı\` rolüne Sahip olmalısın!** `)
if(message.channel.id !== kanal) return message.inlineReply(`<a:cred:856883111210909736> **Bu komutu yalnızca** <#${kanal}> **adlı kanalda kullanabilirsiniz!**`)
if (!kızrol) return message.inlineReply(`<a:cred:856883111210909736> **Kız rolünü ayarlanmadığınız için komut kullanılamaz!**\n **Ayarlamak için:** .kız-rol @rol `)

let member = message.mentions.members.first();
if (!member) return message.inlineReply(`<a:cred:856883111210909736> **Yanlış kullanım!**\n<a:conay:856883094907912223> **Doğru kullanım:** \`.kız @kullanıcı İsim Yaş\``)
let isim = args[1]
if (!isim) return message.inlineReply(`<a:cred:856883111210909736> **Yanlış kullanım!**\n<a:conay:856883094907912223> **Doğru kullanım:** \`.kız @kullanıcı İsim Yaş\``)
let yaş = args[2]
if (!yaş) return message.inlineReply(`<a:cred:856883111210909736> **Yanlış kullanım!**\n<a:conay:856883094907912223> **Doğru kullanım:** \`.kız @kullanıcı İsim Yaş\``)
member.setNickname(`${isim} | ${yaş}`)
member.roles.remove(alınacakrol)
member.roles.add(kızrol) 

const başarılı = new discord.MessageEmbed()

.setColor('2b00ff')
.setDescription(`<a:conay:856883094907912223> **Başarıyla kayıt edildi!**\n\n<a:conay:856883094907912223> **Kız olarak kayıt edilen kullanıcı:** ${member} \n\n<a:conay:856883094907912223> **Kayıt eden yetkili:** <@!${message.author.id}> \n\n<a:conay:856883094907912223> **Kayıt eden yetkilinin toplam kayıt sayısı:** **${kayıtsayı ? `**${kayıtsayı}**` : "0"}**`)
.addField(`<a:conay:856883094907912223> Kullanıcının ismi:`, `${isim}`, true)
.addField(`<a:conay:856883094907912223> Kullanıcının Yaşı:`, `${yaş}`, true)

message.channel.send(başarılı)
db.add(`kayıtsayı_${message.author.id}`, 1)
}
exports.conf = {
  enabled: true,
  guildonly: false,
  aliases: ['KIZ',"kiz","KİZ"],
  permlevel: 0
}
exports.help = {
  name: 'kız',
  description: 'erkek olarak kayıt eder',
  usage: '!erkek @kullanıcı isim yaş'
}