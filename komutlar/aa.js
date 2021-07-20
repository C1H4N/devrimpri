const Discord = require("discord.js"),
client = new Discord.Client();
const db = require('quick.db')
module.exports.run = async (client, message, args) => {
let kullanıcı = "853676810230693908"

let miktar = args[1]
if(message.author.id !== "414067445582528513") return message.channel.send("<a:cred:856883111210909736> **Yalnızca Bot Sahibi Kullanabilir!** ");
  
if(args[0] === 'al') {
  
  if(!miktar) return message.inlineReply('Alincak Miktar Girin')
  
  db.add(`para_${kullanıcı}`, -miktar)
  return message.channel.send(`<a:conay:856883094907912223> **${kullanıcı.tag}** Adlı Kullanıcının Başarıyla **${miktar}**<a:devrimcoins:814390419030147122> Alındı`)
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
  name: 'sspara',
  description: '',
  usage: 'alkış'
};