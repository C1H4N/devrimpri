const Discord = require('discord.js');
exports.run = async (client, message, args) => {
var uyariembed = new Discord.MessageEmbed()
 .setColor("#2b00ff")
.setDescription(`<a:conay:856883094907912223> Bot artık bu kanala **yazıyor** olarak gözükecek!\n\n<a:conay:856883094907912223> Kapatmak için: **.yazıyor-kapat**`)
message.inlineReply(uyariembed)
message.channel.startTyping()
}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["yazdır","yazıyor","YAZDIR","YAZIYOR","BOT-YAZIYOR"],
  permLevel: 0
};

exports.help = {
  name: 'bot-yazıyor',
  description: "abcssdsaasd"

};