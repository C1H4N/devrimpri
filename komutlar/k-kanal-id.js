const Discord = require("discord.js")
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
    
  let kanal = message.mentions.channels.first()
  let embed1 = new Discord.MessageEmbed()
                .setColor("2b00ff")
.setDescription(`<a:cred:856883111210909736> **ID'sini istediğin kanalı etiketlemeyi unuttun!**`)
if (!kanal) return message.inlineReply(embed1)
let embed = new Discord.MessageEmbed()
                .setColor("2b00ff")
.setDescription(`<a:conay:856883094907912223> İstediğiniz kanalın ID'si: **` +kanal.id+`**`)

message.inlineReply(embed)

}

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ['kanalid',"KANALİD","KANAL-İD"],
  permLevel: 0
};

exports.help = {
  name: 'kanal-id',
  description: 'Discord Code Share filan işte',
  usage: 'kanal-id <kanal>'
}; 