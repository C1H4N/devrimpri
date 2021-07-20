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
  if (message.channel.type == "dm") return;
  if (message.channel.type !== "text") return;

  if (!message.member.hasPermission("MANAGE_MESSAGES")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Mesajları Yönet\` iznine sahip olmalısın! `).then(m => m.delete({ timeout: 10000}));

  

  let question = args.join(" ");

  let user = message.author.username;

  if (!question) return message.inlineReply(new Discord.MessageEmbed().setColor("#2b00ff").setDescription(`<a:cred:856883111210909736> **Ne hakkında oylama yapmak istediğinizi yazmayı unuttunuz!**\n<a:conay:856883094907912223> **Doğru kullanım:** \`.oylama <oylama konusu>\``)).then(m => m.delete(({ timeout: 5000})));

  message.channel.send(new Discord.MessageEmbed()
        .setColor("#2b00ff")
        .setThumbnail(client.user.avatarURL())
        .setTimestamp()
        
        .addField(`${client.user.username}`, `**${question}**`)
                       
    )
    .then(function(message) {
      message.react("<a:conay:856883094907912223>");
      message.react("<a:cred:856883111210909736>");
    });
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["oylama","voting","OYLAMA"],
  permLevel: 2
};

exports.help = {
  name: "oylama",
  description: "Oylama yapmanızı sağlamaktadır.",
  usage: "!oylama <oylamaismi>"
};