const Discord = require("discord.js");
const Spectrum = new Set();
exports.run = async (client, message, args) => {
  if (Spectrum.has(message.author.id)) {
           return message.channel.send("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden

    } 
let kişi = message.mentions.members.first()
let embed1 = new Discord.MessageEmbed()
                .setColor("2b00ff")
.setDescription(`<a:cred:856883111210909736> **ID'sini istediğin kişiyi etiketlemeyi unuttun!**`)
if (!kişi) return message.inlineReply(embed1)
let embed = new Discord.MessageEmbed()
                .setColor("2b00ff")
.setDescription(`<a:conay:856883094907912223> İstediğiniz Kişinin ID'si: **${kişi.id}** `)


  message.inlineReply(embed);
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases:['id',"İD"],
  permlevel:0
}

exports.help = {
  name : "id",
  description:"Birisinin İD Sini Alırsınız",
  usage:"!id"
}