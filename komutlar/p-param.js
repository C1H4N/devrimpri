const Discord = require("discord.js"),
client = new Discord.Client();
const db = require('quick.db')
const Spectrum = new Set();

module.exports.run = async (client, message, args) => {
   if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }
let bank = await db.fetch(`bank_${message.author.id}`)
let i = db.fetch(`para_${message.author.id}`)
let doplam = i + bank
const paraembed = new Discord.MessageEmbed()
.setColor("#2b00ff")

.setDescription(`<a:conay:856883094907912223> **<@${message.author.id}>, **Senin toplam **`+ (doplam ? doplam : '0') +`**<a:devrimcoins:814390419030147122>'in var!`)
message.inlineReply(paraembed)
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["para","PARAM","PARA","balance","bal"],
  permLevel: 0
};
exports.help = {
  name: 'param',
  description: '',
  usage: 'alkış'
};