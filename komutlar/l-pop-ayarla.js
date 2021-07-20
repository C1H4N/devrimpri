const Discord = require("discord.js"),
client = new Discord.Client();
const db = require('quick.db')
module.exports.run = async (client, message, args) => {
let kullanıcı = message.mentions.users.first() || message.author

let miktar = args[1]
if(message.author.id !== "414067445582528513") return message.inlineReply("<a:cred:856883111210909736> **Yalnızca Bot Sahibi Kullanabilir!** ");
if(args[0] === 'ver') {
  if(!kullanıcı) return message.reply('<a:cred:856883111210909736> **Kime Popülerlik vereceğini etiketlemeyi unuttun!**')
  
  if(!miktar) return message.reply('<a:cred:856883111210909736> **Kaç Popülerlik vereceğini yazmayı unuttun!**')
  
  db.add(`reputation-${kullanıcı.id}-${message.guild.id}`, miktar)
  
 return message.inlineReply(`<a:conay:856883094907912223> ${kullanıcı.username} adlı kullanıcıya başarıyla **${miktar}** Popülerlik verildi.`)
  
}
  
if(args[0] === 'al') {
  if(!kullanıcı) return message.reply('<a:cred:856883111210909736> **Kimden Popülerlik alacağını etiketlemeyi unuttun!**')
  
  if(!miktar) return message.reply('<a:cred:856883111210909736> **Kaç Popülerlik alacağını yazmayı unuttun!**')
  
  db.add(`reputation-${kullanıcı.id}-${message.guild.id}`, -miktar)
  return message.inlineReply(`<a:conay:856883094907912223> ${kullanıcı.username} adlı kullanıcıdan başarıyla **${miktar}** Popülerlik alındı.`)
}
message.inlineReply('<a:cred:856883111210909736> Doğru İşlem Girin! **.pop-ayarla ver/al**')
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["pop-AYARLA","popayarla"],
  permLevel: "BOT_OWNER"
};
exports.help = {
  name: 'pop-ayarla',
  description: '',
  usage: 'alkış'
};