const discord = require('discord.js');
const Spectrum = new Set();
exports.run = async(client, message, args) => {
    if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `1` Saatte Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 3600000);// milisaniye cinsinden
    }
if (!message.member.hasPermission("KICK_MEMBERS")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Üyeleri at\` yetkisine sahip olmalısın.`);
message.channel.createInvite({maxAge: 0}).then((invite) => {
    const embed = new discord.MessageEmbed()
   .setColor("#2b00ff")
.setFooter("Sende sunucunu tanıtmak için botu ekleyip .sunucu-tanıt yazabilirsin!")
    .setDescription(`<a:conay:856883094907912223> Sunucu ismi: **${message.guild.name}**\n\n<a:conay:856883094907912223> Üye sayısı: **${message.guild.memberCount}**\n\n<a:conay:856883094907912223> Tanıtan kişi: <@${message.author.id}>\n\n<a:conay:856883094907912223> [**Sunucuya katılmak için tıkla!**](${invite})`)
    client.channels.cache.get("866628648501116949").send(embed)
    return message.inlineReply(`<a:conay:856883094907912223> **Sunucun destek sunucumuzda tanıtıldı! »** https://discord.gg/ogrencininsesi`)
   

})};
exports.conf = {
    enabled: true, 
    guildOnly: false,
    aliases: ["sunucutanıt","SUNUCUTANIT","SUNUCU-TANIT"],
    permLevel: 0
    };
    exports.help = {
        name : "sunucu-tanıt"
        };