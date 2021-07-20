const Discord = require("discord.js"),
client = new Discord.Client();
const db = require('quick.db')
module.exports.run = async (client, message, args) => {
let kullanıcı = message.mentions.users.first() || message.author

let miktar = args[1]
if(message.author.id !== "414067445582528513") return message.channel.send("<a:cred:856883111210909736> **Yalnızca Bot Sahibi Kullanabilir!** ");
if(args[0] === 'ver') {
  if(!kullanıcı) return message.inlineReply('Kullanıcıyı Etiketle')
  
  if(!miktar) return message.inlineReply('Verilcek Miktar Girin')
  
  db.add(`para_${kullanıcı.id}`, miktar)
  
 return message.channel.send(`<a:conay:856883094907912223> **${kullanıcı.username}** Adlı Kullanıcıya Başarıyla **${miktar}**<a:devrimcoins:814390419030147122> Verildi`)
  
}
  
if(args[0] === 'al') {
  if(!kullanıcı) return message.inlineReply('Kullanıcıyı Etiketle')
  
  if(!miktar) return message.inlineReply('Alincak Miktar Girin')
  
  db.add(`para_${kullanıcı.id}`, -miktar)
  return message.channel.send(`<a:conay:856883094907912223> **${kullanıcı.username}** Adlı Kullanıcının Başarıyla **${miktar}**<a:devrimcoins:814390419030147122> Alındı`)
}
message.channel.send('Doğru İşlem Giriniz .para-ayarla ver/al')
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: [],
  permLevel: "BOT_OWNER"
};
exports.help = {
  name: 'para-ayarla',
  description: '',
  usage: 'alkış'
};