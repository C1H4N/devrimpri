const Discord = require("discord.js");
const Spectrum = new Set();
exports.run = function(client, message, args) {
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 
  const ping = new Discord.MessageEmbed()
  .setDescription(`<a:conay:856883094907912223> Ping: **${client.ws.ping}ms**\n<a:conay:856883094907912223> Mesaj Gecikmesi: **${new Date().getTime() - message.createdTimestamp}ms**`)
  .setColor('#2b00ff')
 

     message.inlineReply(ping)
};
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["PİNG"],
  permLevel: 0
};

exports.help = {
  name: "ping"
};