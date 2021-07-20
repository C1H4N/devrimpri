const Discord = require('discord.js');
const data = require('quick.db');
const moment = require('moment');
const Spectrum = new Set();

moment.locale('tr');

exports.run = async (client, message, args) => {
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 
message.channel.send(new Discord.MessageEmbed()
.setColor('#2b00ff')

.setTitle(client.user.username)

.addField('<a:conay:856883094907912223> Çalışma Süresi', '```'+moment.duration(client.uptime).format("D [gün], H [saat], m [dakika], s [saniye]")+'```', true)
.addField('<a:conay:856883094907912223> Sunucu', '```'+client.guilds.cache.size+'```', true)
.addField('<a:conay:856883094907912223> Kullanıcılar', '```'+client.guilds.cache.reduce((a, b) => a + b.memberCount, 0).toLocaleString()+'```', true)
.addField('<a:conay:856883094907912223> Ping', '```'+client.ws.ping.toFixed(0)+'```', true));
  







};
exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ["bot-bilgi","botbilgi","i","İSTATİSTİK","istatistik","BOT-İNFO","bot-ino","botinfo"],
  permLevel: 0
}

exports.help = {
  name: 'istatistik'
};