const Discord = require("discord.js");
const db = require("quick.db");

exports.run = (client, message, args) => {
if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olmalısın.`);
  let tag = (args[0])
let kanal = message.mentions.channels.first()
const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription("<a:cred:856883111210909736> **Lütfen verilecek tagı ve bir kanal girin!**\n<a:conay:856883094907912223> **Doğru kullanım:** `.ototag-ayarla <tag> #kanal`")
  if (!tag)

    return message.channel.send(embedd)
if (!kanal)
    return message.channel.send(embedd)
const embddedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription("<a:cred:856883111210909736> **Tag en fazla 5 karakter olabilir!**")
 if (tag > 5)
    return message.channel.send(embddedd)
  db.set(`ototagg${message.guild.id}`, tag);
db.set(`ototagK_${message.guild.id}`, kanal.id) 
const embekdd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> Ototag **${tag}** olarak ayarlandı.\n\n<a:conay:856883094907912223> Ototag kanalı ${kanal} olarak ayarlandı.\n\n<a:conay:856883094907912223> Kapatmak isterseniz: **.ototag-kapat**`)
  message.channel.send(embekdd);
}
exports.conf = {
   enabled: true,
   guildOnly: false,
   aliases: ["oto-tag","ototag-ayarla"],
   permlevel: 0
}
exports.help = {
  name: "ototag",
  description: 'Sunucuya katılan kullanıcılara oto tag verebilirsiniz.',
  usage: 'ototag '
}