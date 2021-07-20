const Discord = require('discord.js');

exports.run = (client, message, args) => {
  if (!message.member.hasPermission("BAN_MEMBERS")) return message.inlineReply("<a:cred:856883111210909736> Bu komutu kullanabilmek için `Üyeleri Yasakla` yetkisine sahip olman gerek!");
    let kullanici = args[0];
    const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription("<a:cred:856883111210909736> **Bir kullanıcı ID girmelisin!**\n\n<a:conay:856883094907912223> **Doğru kullanım:** `.ban-sorgu 123456789012345`")
    if (!kullanici) return message.channel.send(embedd)
    message.guild.fetchBans()
        .then(bans => {
            if (!bans.has(kullanici)) {
              const embdedd = new Discord.MessageEmbed()
              .setColor('2b00ff')
              .setDescription(`<a:cred:856883111210909736> **Bu kullanıcının sunucuda yasağı bulunmuyor.**`)
                return message.channel.send(embdedd)
            }
        })
    message.guild.fetchBan(kullanici).then(({ user, reason }) => {
      const embddedd = new Discord.MessageEmbed()
              .setColor('2b00ff')
              .setDescription(`<a:conay:856883094907912223> **${user.tag}** adlı kullanıcının sunucuda yasağı **bulunuyor.**\n\n<a:conay:856883094907912223> Nedeni: **${reason ? reason : "Belirtilmemiş"}**`)
        message.channel.send(embddedd)

    })
}

exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ["BANSORGU","BAN-SORGU","bansorgu"],
    permLevel: 0
};

exports.help = {
    name: 'ban-sorgu',
    description: 'Ban sorgulama yaparsınız.',
    usage: 'ban-sorgu'
};