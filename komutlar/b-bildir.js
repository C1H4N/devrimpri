const Discord = require("discord.js");
exports.run = async (client, message, args) => {
const Spectrum = new Set();
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `10` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 10000);// milisaniye cinsinden
    } 
let istek = args.slice(0).join(' ')
if(!istek) return message.inlineReply('<a:cred:856883111210909736> **Neyi bildirmek istediğinizi yazmayı unuttunuz!**').then(message => message.delete({ timeout: 5000 }));

const embed = new Discord.MessageEmbed()
.setColor('#2b00ff')
.setDescription(`**Kanal:** ${message.channel.name}\n**Bildirilen Sunucu:** ${message.guild.name}\n**Bildiren Kullanıcı:** <@${message.author.id}>\n**Bildiren Kullanıcı ID:** ${message.author.id} \n**Bildirilen:** ${istek}`)
client.channels.cache.get('864158690852601907').send(embed)
  
message.inlineReply("<a:conay:856883094907912223> **Teşekkürler! Bildiriminiz gönderildi.**");
};
module.exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["bugbildir","bug-bildir","BUG","bug-gönder","BİLDİR","bildir","report","REPORT","öneri","ÖNERİ"],
  permLevel: 0
};

module.exports.help = {
  name: 'bug',
  description: 'Ülkelerin bitcoin değerlerini gösterir',
  usage: 'bitcoin'
};