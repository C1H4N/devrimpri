const Discord = require("discord.js");
const db = require("quick.db");
const Spectrum = new Set();
const ayarlar = require('../ayarlar.json');

exports.run = async (client, message, args) => {
 if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }
let prefix = await require('quick.db').fetch(`prefix.${message.guild.id}`) || ayarlar.prefix
const eğlence = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setTitle("<a:ColorLoading:853605973918613514> Bot Komutları <a:ColorLoading:853605973918613514>")
 .setTimestamp()

.setDescription(`\n**${prefix}botbilgi** » Botun istatistiklerine bakabilirsiniz.\n**${prefix}bildir** » Öneri, istek, şikayet ya da hataları bu komutla bildirebilirsiniz.\n**${prefix}ping** » Botun Ping bilgilerini gösterir.\n**${prefix}linkler** » Botun bağlantılarını gösterir.`)

message.channel.send(eğlence)
}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["BOT"],
  permLevel: 0
};

exports.help = {
  name: 'bot',
  description: 'Hediye Alırsınız',
  usage: 'hediye-ver'
};