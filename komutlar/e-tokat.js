const Discord = require("discord.js");
const Spectrum = new Set();
exports.run = function(client, message, args) {
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 

let user = message.mentions.users.first();

if (message.mentions.users.size < 1)
return message

      .inlineReply("<a:cred:856883111210909736> **Tokatlamam gereken kişiyi etiketlemeyi unuttun!**")
      .catch(console.error);

const Embedmatador = new Discord.MessageEmbed()

    .setColor("2b00ff")
    .setDescription("<@"+message.author.id + `>, ${user}` + "**'i tokatladı! **"
    )

    .setImage("https://4.bp.blogspot.com/-WfzGkNhjFIE/Vi-vwoWklXI/AAAAAAAAPCc/HXSnXtEMGs0/s1600/kemal_sunal_sener_sen_tokat.gif")
    

message.channel.send(Embedmatador);

};

exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ["tokat-at", "tokatat","TOKAT","TOKATAT"],
  permLevel: 0
};

exports.help = {
  name: "tokat",
  description: "Belirtilen kişiyi, Tokatlar!",
  usage: "tokat"
};