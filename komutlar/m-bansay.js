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
 let guild = message.guild;

    guild.fetchBans()

        .then(bans => message.inlineReply(new Discord.MessageEmbed().setColor("2b00ff").setDescription(`<a:conay:856883094907912223> **Sunucuda ${bans.size} banlanmış üye bulunmakta!** `)))
        .catch(console.error);

}

exports.conf = {
    enabled: true,
    aliases: ['ban-say',"BANSAY","BANLILAR","banlılar"],
    permLevel: 0
  };

  exports.help = {
    name: "bansay",
    description: "Sunucudan banlanan kişilerin sayısını gösterir",
    usage: "bansay"
  }