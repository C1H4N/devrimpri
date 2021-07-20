const Discord = require('discord.js');
const db = require('quick.db');
const Spectrum = new Set();
exports.run = async (client, message, args) => {
if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!").then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 6000);// milisaniye cinsinden
    } 
    let user = message.mentions.members.first();
const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription('<a:cred:856883111210909736> **Kendine popülerlik puanı ekleyemezsin!**')
    if (user.id === message.author.id) return message.inlineReply(embedd);

    db.add(`reputation-${user.id}-${message.guild.id}`, 1)
const embeddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **${user.displayName}** adlı kullanıcıya **1 popülerlik** puanı eklendi.`)
    message.inlineReply(embeddd)
}

exports.conf = {
    aliases: ['reputation', "REP"]
}

exports.help = {
    name: 'rep',
    description: 'Kullanıcıya itibar puanı eklersiniz.',
    usage: 'itibar'
}