const Discord = require("discord.js");
const db = require("quick.db");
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

  if (!message.member.hasPermission("KICK_MEMBERS")) {
    const embed = new Discord.MessageEmbed()
      .setDescription("<a:cred:856883111210909736> Bu komutu kullanmak için `Üyeleri At` yetkisine sahip olmalısın!")
      .setColor("#2b00ff");

    message.channel.send(embed);

    return;}

  var u = message.mentions.users.first() || client.users.resolve(args[0]) || client.users.cache.find(u => u.username === args[0]) || client.users.cache.get(args[0]);
if (!u) {return message.inlineReply(new Discord.MessageEmbed()
        .setDescription("<a:cred:856883111210909736> **Atılacak kişiyi etiketlemeyi unuttun!**\n<a:conay:856883094907912223> **Doğru kullanım:** `.kick @Cihan`")
        .setColor("#2b00ff"));}
        
  const embedssd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription('<a:cred:856883111210909736> **Bu kullanıcı senden daha üst veya aynı rolde olduğu için atamazsın.**')
if (message.guild.members.cache.has(u.id) && message.guild.members.cache.get(u.id).roles.highest.position >= message.member.roles.highest.position && message.member.id != message.guild.owner.id) return message.inlineReply(embedssd);
const embeqqdd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription('<a:cred:856883111210909736> **Bu kullanıcıyı sunucudan atamam.**') 
if (message.guild.members.cache.has(u.id) && !message.guild.members.cache.get(u.id).bannable) return message.inlineReply(embeqqdd);
  const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **Başarıyla** ${u} **sunucudan atıldı!**`)
  message.channel.send(embedd);

        message.guild.member(u).kick();
      }
    ;
  ;
;

module.exports.conf = {
  aliases: ["kickle","KİCK","AT","at"],
  permLevel: 2,
  enabled: true,
  guildOnly: true,
  kategori: "moderasyon"
};

module.exports.help = {
  name: "kick",
  description: "kick",
  usage: "kick"
};
//