const Discord = require('discord.js')
const Spectrum = new Set();
    exports.run = async(client, message, args) => {
      if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 
        const codemarefiroller = new Discord.MessageEmbed()
        .setDescription(`
            **Sunucuda toplam \`${message.guild.roles.cache.size}\` rol var**
            **Roller:**
            
            ${message.guild.roles.cache.map(r => `${r}`).join('\n ')}
        `)
        .setColor('2b00ff')

        message.channel.send(codemarefiroller)
    } //CodeMareFi :)

exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ['Roller','ROLLER'],
    permLevel: 0
}

exports.help = {
    name: 'roller'
}