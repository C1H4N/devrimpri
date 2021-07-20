const { MessageEmbed } = require("discord.js");
const Spectrum = new Set();
const db = require('quick.db')
module.exports.run = async (client, message, args) => {

    if (Spectrum.has(message.author.id)) {
           return message.channel.send("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }
  
 let money = db.all().filter(data => data.ID.startsWith(`para_`)).sort((a, b) => b.data - a.data);
        if (!money.length) {
            let noEmbed = new MessageEmbed()
                .setAuthor(message.member.displayName, message.author.displayAvatarURL())
                .setColor("2b00ff")
                .setFooter("**Zengin Yok!**")
            return message.channel.send(noEmbed)
        };

        money.length = 20;

        var finalLb = "";
        for (var i in money) {
            if (money[i].data === null) money[i].data = 0
            finalLb += `**${money.indexOf(money[i]) + 1}.** ${client.users.cache.get(money[i].ID.split('_')[1]) ? client.users.cache.get(money[i].ID.split('_')[1]).tag : "Silinmiş Hesap#0000"} » **${money[i].data}**\n`;
        };

        const embed = new MessageEmbed()
            .setTitle(`🌐Global Zenginlik Sıralaması🌐`)
            .setColor("2b00ff")
            .setDescription(finalLb)
            
        message.channel.send(embed);
    }
;

module.exports.conf = {

  enabled: true,  
  guildOnly: false, 
  aliases: [], 
  permLevel: 0
};

module.exports.help = {
    name: "zenginler"
};