const Discord = require('discord.js');
const ayarlar = require('../ayarlar.json');
const Spectrum = new Set();

 
exports.run = (client, message, params) => {
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 
   
  
  const CrewCodeembed = new Discord.MessageEmbed()
  .setColor("2b00ff")
 
  .setTitle(`${message.guild.name}`)
  .setImage(message.guild.iconURL())
  message.channel.send(CrewCodeembed)
}


exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ["sunucu-resmi","sunucupp","SUNUCUPP","SUNUCURESMİ","SUNUCU-RESMİ","sunucu-pp"],
  kategori: "eğlence",
  permLevel: 0
};

exports.help = {
  name: "sunucuresmi",
  description: "",
  usage: ""
};