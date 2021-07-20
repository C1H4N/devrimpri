const Discord = require("discord.js");
const db = require("quick.db");

const Spectrum = new Set();
exports.run = async (client, message, args) => {
 if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }
  function rastgeleMiktar(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min)) + min;
  }
  
    
    let i = db.fetch(`praypuan.${message.author.id}`);
let embed = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription(`<a:conay:856883094907912223> **${message.author.username}**, şansı içinizde hissedebilirsiniz!\n<a:conay:856883094907912223> Toplam **${i ? i : '0'}** şans puanın oldu!`)
    message.channel.send(embed);
  db.add(`praypuan.${message.author.id}`, 1)
 
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["ŞANS","pray","PRAY"],
  permLevel: 0
};

exports.help = {
  name: 'şans',
  description: '',
  usage: 'alkış'
};