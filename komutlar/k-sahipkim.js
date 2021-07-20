
const Discord = require("discord.js");


 
exports.run = function(client, message, args) {

 
  
  const afk = new Discord.MessageEmbed()
  .setColor('#2b00ff')
 
  .setDescription(`<a:conay:856883094907912223> **Bu sunucunun sahibi:**\n\n<a:conay:856883094907912223> ${message.guild.owner}`)
  message.channel.send(afk)
 
};
 

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ['SAHİPKİM',"kurucukim","KURUCUKİM","SAHİP-KİM","sahip-kim","kurucu-kim","sahip","SAHİP"],
  permLevel: 0
};

exports.help = {
  name: 'sahipkim',
  description: '',
  usage: 'alkış'
};
  