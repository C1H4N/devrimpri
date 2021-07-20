const dc = require("discord.js")
const db = require("quick.db")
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
if(!message.member.hasPermission("ADMINISTRATOR")) return message.channel.send(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olmalısın.`)
  let sunucu = message.guild;
let sebep = args.slice(1).join(' ');
let user = message.mentions.members.first();


var uyariembed = new dc.MessageEmbed()
 .setColor("#2b00ff")
.setDescription('<a:cred:856883111210909736> **Uyaracağın kişiyi etiketlemeyi unuttun!**\n\n<a:conay:856883094907912223> **Doğru kullanım:** `.uyar @cihan <sebep>`')
if (!message.mentions.users.size) return message.inlineReply(uyariembed);

var sebepembed = new dc.MessageEmbed()
 .setColor("#2b00ff")
.setDescription('<a:cred:856883111210909736> **Uyaracağım kişiyi neden uyarılacağını yazmayı unuttun!**\n\n<a:conay:856883094907912223> **Doğru kullanım:** `.uyar @cihan <sebep>`')
 if (!sebep) return message.inlineReply(sebepembed);

    db.add(`uyarilar_${user.id}-${message.guild.id}`, 1)
    message.inlineReply(`<a:conay:856883094907912223> **${user.displayName}** adlı kullanıcı uyarıldı!`)
var ozeldm = new dc.MessageEmbed()
 .setColor("#2b00ff")
.setDescription(`<a:cred:856883111210909736> **${sunucu}** sunucusunda uyarıldın!\n\n<a:conay:856883094907912223> **Sebep:** \`${sebep}\``)
return user.send(ozeldm);
}
exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ["WARN"],
  permLevel: 3
};

exports.help = {
  name: 'uyar',
  description: 'İstediğiniz kişiyi istediğiniz rolü verir.',
  usage: 'rol-ver [kullanıcı] [@rol]'
};