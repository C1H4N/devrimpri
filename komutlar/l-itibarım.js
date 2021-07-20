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


const target = message.mentions.members.first() || message.member;

let user = message.mentions.members.first();
let i = db.get(`reputation-${target.id}-${message.guild.id}`)
const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> ${target} adlı kullanıcının **${i ? i : '0'} popülerliği** var!`)
    
message.inlineReply(embedd)
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["popülerlik","itibar","İTİBAR","POPÜLERLİK","POP","pop"],
  permLevel: 0
};
exports.help = {
  name: 'itibarım',
  description: '',
  usage: 'alkış'
};