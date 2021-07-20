const Discord = require('discord.js');
const Spectrum = new Set();
exports.run = (client, message, args) => {
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 
    let mesaj = args.slice(0).join(' ');
    if (mesaj.length < 1) return message.inlineReply('<a:cred:856883111210909736> **Hacklemek istediğin kişiyi etiketlemeyi unuttun!**');
    const embed = new Discord.MessageEmbed()
    .setColor("2b00ff")

    .setDescription(`<a:conay:856883094907912223>**  ${mesaj}, <@` + message.author.id + '> senin cihazına girdi!**')
        .setImage(`https://media.discordapp.net/attachments/591976610551431188/810893500023439400/devrimhack.gif`)
    return message.channel.send(embed);
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["hack","HACKLE","HACK"],
  permLevel: 0
};

exports.help = {
  name: 'hackle',
  description: 'Hacked By Error Bot',
  usage: 'hackle'
};
