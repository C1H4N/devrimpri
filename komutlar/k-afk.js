const db = require("quick.db");
const Discord = require("discord.js");
const ayarlar = require('../ayarlar.json');
let prefix = ayarlar.prefix
 
exports.run = function(client, message, args) {

  var USER = message.author;
  var REASON = args.slice(0).join("  ");
  const embed = new Discord.MessageEmbed()
  .setColor('#2b00ff')
  
  .setDescription(`<a:cred:856883111210909736> **AFK olmak için bir sebep belirtmeyi unuttun!**`)
  if(!REASON) return message.channel.send(embed)
  db.set(`afk_${USER.id}`, REASON);
  db.set(`afk_süre_${USER.id}`, Date.now());
  const afk = new Discord.MessageEmbed()
  .setColor('#2b00ff')
 
  .setDescription(`<a:conay:856883094907912223> Başarıyla **${REASON}** sebebiyle Afk Moduna Girildi.`)
  message.channel.send(afk)
 
};
 

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ['AFK'],
  permLevel: 0
};

exports.help = {
  name: 'afk',
  description: '',
  usage: 'alkış'
};
  