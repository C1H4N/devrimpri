const Discord = require('discord.js');
exports.run = async (client, message, args) => {
var uyariembed = new Discord.MessageEmbed()
 .setColor("#2b00ff")
.setDescription(`<a:conay:856883094907912223> Başarıyla bot yazıyor kapatıldı!\n\n<a:conay:856883094907912223> Açmak için: **.yazıyor**`)
message.inlineReply(uyariembed)
message.channel.stopTyping()
}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["yazdır-kapat","yazıyor-kapat","YAZDIR-KAPAT","YAZIYOR-KAPAT","BOT-YAZIYOR-KAPAR"],
  permLevel: 0
};

exports.help = {
  name: 'bot-yazıyor-kapat',
  description: "abcssdsaasd"

};