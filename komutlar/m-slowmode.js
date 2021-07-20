const Discord = require('discord.js');
const Spectrum = new Set();
exports.run = async(client, message, args) => {
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 6000);// milisaniye cinsinden
    } 
if (message.channel.type !== "text") return;
const limit = args[0] ? args[0] : 0;
  if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için "\`Yönetici\`" yetkisine sahip olmalısın.`);
  if(!limit) {
              var embed = new Discord.MessageEmbed()
                .setDescription(`<a:cred:856883111210909736> **Yanlış kullanım!**\n\n<a:conay:856883094907912223> **Doğru kullanım:** \`.slowmode [0/120]\``)
                .setColor("#2b00ff")
                
             
            message.channel.send({embed})
            return
          }
if (limit > 120) {
    return message.inlineReply(new Discord.MessageEmbed().setDescription("<a:cred:856883111210909736> **Süre limiti en fazla 120 saniye olabilir.**").setColor("#2b00ff"));
}
    message.inlineReply(new Discord.MessageEmbed().setDescription(`<a:conay:856883094907912223> Yazma süre limiti **${limit}** saniye olarak ayarlandı!`).setColor("#2b00ff"));
var request = require('request');
request({
    url: `https://discordapp.com/api/v7/channels/${message.channel.id}`,
    method: "PATCH",
    json: {
        rate_limit_per_user: limit
    },
    headers: {
        "Authorization": `Bot ${client.token}`
    },
})};
  exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["slow-mode", "slowmode", "yavas-mod", 'yavasmod', 'yavaşmod',"SLOWMODE","SLOW-MODE","YAVAŞMOD","YAVAŞ-MOD"],
  permLevel: 2,
};

exports.help = {
  name: 'yavaş-mod',
  description: 'Sohbete yazma sınır (süre) ekler.',
  usage: 'yavaş-mod [1/120]',
};
