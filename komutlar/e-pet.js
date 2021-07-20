const Discord = require("discord.js");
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
  const Member = message.mentions.members.first() || message.guild.members.cache.get(args[0]) || message.member;

        try {
            return message.channel.send(new (require("discord.js")).MessageAttachment(encodeURI(`https://api.monkedev.com/canvas/petpet?imgUrl=${Member.user.displayAvatarURL({ format: "png" })}`), "Petpat.gif"));
        } catch (_) {
            console.log(_);
            return message.channel.send("Unable To Generate Petpat Or Something Went Wrong!");
        }
    }
;
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["PET","ped","PED"],
  permLevel: 0
};

exports.help = {
  name: 'pet',
  description: '',
  usage: 'alkış'
};