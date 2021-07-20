const discord = require("discord.js"),
client = new discord.Client();
const db = require('quick.db')
const Spectrum = new Set();
const bt = require('best-tools');
exports.run = async(client, message, args) => {
 if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }
  
  let miktarsonuç = (bt.rastgele("350", "pozitif"))
   
   
    db.add(`para_${message.author.id}`, miktarsonuç)
    const embed = new discord.MessageEmbed()
.setColor("#2b00ff")
    .setDescription(`<a:conay:856883094907912223> **${message.author.username},** başarılı bir şekilde çalıştın ve **${miktarsonuç}**<a:devrimcoins:814390419030147122> kazandın!`)
    return message.inlineReply(embed)
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["ÇALIŞ"],
  permLevel: 0
};
exports.help = {
  name: 'çalış',
  description: '',
  usage: 'alkış'
};