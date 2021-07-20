const Discord = require("discord.js"),
client = new Discord.Client();
const db = require('quick.db')
module.exports.run = async (client, message, args) => {
let kullanıcı = message.mentions.users.first() || message.author

let miktar = args[1]
if(message.author.id !== "414067445582528513") return message.inlineReply("<a:cred:856883111210909736> **Yalnızca Bot Sahibi Kullanabilir!** ");
if(args[0] === 'ver') {
  if(!kullanıcı) return message.reply('<a:cred:856883111210909736> **Kime XP vereceğini etiketlemeyi unuttun!**')
  
  if(!miktar) return message.reply('<a:cred:856883111210909736> **Kaç XP vereceğini yazmayı unuttun!**')
  
  db.add(`guild_${message.guild.id}_xp_${kullanıcı.id}`, miktar)
  
 return message.inlineReply(`<a:conay:856883094907912223> ${kullanıcı.username} adlı kullanıcıya başarıyla **${miktar}** XP verildi.`)
  
}
  
if(args[0] === 'al') {
  if(!kullanıcı) return message.reply('<a:cred:856883111210909736> **Kimden XP alacağını etiketlemeyi unuttun!**')
  
  if(!miktar) return message.reply('<a:cred:856883111210909736> **Kaç XP alacağını yazmayı unuttun!**')
  
  db.add(`guild_${message.guild.id}_xp_${kullanıcı.id}`, -miktar)
  return message.inlineReply(`<a:conay:856883094907912223> ${kullanıcı.username} adlı kullanıcıdan başarıyla **${miktar}** XP alındı.`)
}
message.channel.send('<a:cred:856883111210909736> Doğru İşlem Girin! **.xp-ayarla ver/al**')
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["XP-AYARLA","xpayarla"],
  permLevel: "BOT_OWNER"
};
exports.help = {
  name: 'xp-ayarla',
  description: '',
  usage: 'alkış'
};