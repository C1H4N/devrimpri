const Discord = require("discord.js");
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

  let mesaj = args.slice(0).join(" ");
  if (mesaj.length < 1) return message.inlineReply("<a:cred:856883111210909736> **Öpeceğin kişiyi etiketlemeyi unuttun!**");

const Embedmeyrnn = new Discord.MessageEmbed()

    .setAuthor(" ")
    .setColor(`2b00ff`)
    
    .setDescription("<@" +
      message.author.id +
        `>, ** ${mesaj}'i öptü.**`
    )

    .setImage(
               `https://64.media.tumblr.com/1cdaf3c58c6737a9c447a29e54229e4e/911b7a27dc3f0ec4-41/s250x400/530e4765537f674b3d321d221998fbc68fac8807.gif`
 );
  return message.channel.send(Embedmeyrnn);
};

exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ["ÖP"],
  kategori: "eğlence",
  permLevel: 0
};

exports.help = {
  name: "öp",
  description: "İstediğiniz kişiyi öpersiniz.",
  usage: "öp"
};