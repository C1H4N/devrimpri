const Discord = require('discord.js');



 exports.run = async (client, message, args, bot) => {
        try {
            let member = await message.mentions.members.first() || message.guild.members.cache.get(args[0]) || message.guild.members.cache.find(r => r.user.username.toLowerCase() === args.join(' ').toLocaleLowerCase()) || message.guild.members.cache.find(r => r.displayName.toLowerCase() === args.join(' ').toLocaleLowerCase()) || message.member;

            let invites = await message.guild.fetchInvites()

            let memberInvites = invites.filter(i => i.inviter && i.inviter.id === member.user.id);

            if (memberInvites.size <= 0) {
                return message.inlineReply(`<a:cred:856883111210909736> **${member.displayName}'nin hiç davet yok!**`, (member === message.member ? null : member));
  {}          }

            let content = memberInvites.map(i => i.code).join("\n");
            let index = 0;
            memberInvites.forEach(invite => index += invite.uses);

            let embed = new Discord.MessageEmbed()
                .setColor("2b00ff")
          
                .setAuthor(`${member.displayName} Davet Bilgisi `)
                
                .addField("**Davet Edilen Kişi Sayısı**", index)
                .addField("Davet Kodları\n\n", content);
            message.channel.send(embed);
        } catch (e) {
            return message.channel.send(e.message)
        }
    }
;
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["davetim","DAVETİM","İNVİTES","INVITES"],
  permLevel: 0
};

exports.help = {
  name: 'invites',
  description: 'Discord Code Share filan işte',
  usage: 'kanal-id <kanal>'
}; 