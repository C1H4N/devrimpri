const Discord = require("discord.js");
const NSFW = require("discord-nsfw");
const nsfw = new NSFW();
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
if (message.channel.nsfw === true) {
const image = await nsfw.fourk();
const embed = new Discord.MessageEmbed()
    

    .setColor("#2b00ff")
    .setImage(image);
message.channel.send(embed);
}
 else {
    message.inlineReply("<a:cred:856883111210909736> **NSFW Olarak işaretlenmemiş kanallarda bu komutu çalıştıramazsın!**")
  }

}

exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ["4k","FOURK","fourk"],
  permLevel: 0
};

exports.help = {
  name: '4K',
  description: 'güncel sor',
  usage: 'sor <soru>'
};