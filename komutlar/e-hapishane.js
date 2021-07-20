const Discord = require('discord.js');
var Jimp = require('jimp');
const Spectrum = new Set();
exports.run =  (client, message, args) => {
if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 
  var user = message.mentions.users.first() || message.author;
     
        var user = message.mentions.users.first() || message.author;
        if (!message.guild) user = message.author;

        Jimp.read(user.displayAvatarURL({format: "png"}), (err, image) => {
            image.resize(295, 295)
            image.greyscale()
            image.gaussian(1)
            Jimp.read("https://media.discordapp.net/attachments/857299816684847144/864422254465253396/devrimjail.png", (err, avatar) => {
                avatar.resize(295, 295)
                image.composite(avatar, 4, 0).write(`./img/wasted/${client.user.id}-${user.id}.png`);
                setTimeout(function() {
                    message.channel.send(new Discord.MessageAttachment(`./img/wasted/${client.user.id}-${user.id}.png`));
                }, 1000);
        
            });
        });
 
}
exports.conf = {
  enabled: true,  
  aliases: ["jail"],
  guildOnly: false,
  permLevel: 0
};

 exports.help = {
  name: 'hapishane',
  description: 'Zar Atın',
  usage: ''
};