const Discord = require('discord.js');
exports.run = (client, message, args) => {

  if (!message.guild) return;
  if (!message.member.hasPermission("MANAGE_ROLES")) return message.inlineReply('<a:cred:856883111210909736> Bu komutu kullanabilmek için **Rolleri Yönet** iznine sahip olmalısın!');
  let guild = message.guild
  let rol = message.mentions.roles.first() || message.guild.roles.cache.find(a => a.name == args.slice(1).join(' ')); 
  let user = message.mentions.members.first()  
const embeddd = new Discord.MessageEmbed()
        .setDescription('<a:cred:856883111210909736> **Yanlış kullanım!**\n<a:conay:856883094907912223> **Doğru kullanım:** `.rol-ver @kulanıcı <rol>`')
        
        .setColor("2b00ff")
  if (!user) return message.inlineReply(embeddd).catch(console.error);
const embedddd = new Discord.MessageEmbed()
        .setDescription('<a:cred:856883111210909736> **Yanlış kullanım!**\n<a:conay:856883094907912223> **Doğru kullanım:** `.rol-ver @kulanıcı <rol>`')
        
        .setColor("2b00ff")
  if (!rol) return message.inlineReply(embedddd);
user.roles.add(rol)
const embed = new Discord.MessageEmbed()
        .setDescription(`<a:conay:856883094907912223> ${user} kullanıcısına başarıyla ${rol} rolü verildi!`)
        
        .setColor("2b00ff")
        
    message.channel.send(embed)

};

exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ["rolver","ROLVER","ROL-VER"],
  permLevel: 3
};

exports.help = {
  name: 'rol-ver',
  description: 'İstediğiniz kişiyi istediğiniz rolü verir.',
  usage: 'rol-ver [kullanıcı] [@rol]'
};