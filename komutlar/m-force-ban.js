const { MessageEmbed } = require('discord.js');
const Spectrum = new Set();
exports.run = async (client, message, args) => {
 if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
       
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }
    if (!message.member.hasPermission("BAN_MEMBERS")) return message.inlineReply("<a:cred:856883111210909736> Bu komutu kullanabilmek için `Üyeleri Yasakla` yetkisine sahip olman gerek!");
    let user = args[0];
    const banList = await message.guild.fetchBans();
    if (!user || isNaN(user) ) {
        return message.channel.send(new MessageEmbed().setColor("#2b00ff").setDescription(`<a:cred:856883111210909736> **Bir kullanıcı ID girmelisin!**\n<a:conay:856883094907912223> **Doğru kullanım:** \`.ban 123456789012345678\``))}
if (banList.has(user)) {
        return message.channel.send(new MessageEmbed().setColor("#2b00ff").setDescription(`<a:cred:856883111210909736> **Kullanıcı ID hatalı veya kullanıcı zaten yasaklı!**`))}
    message.guild.members.ban(user);
    message.channel.send(new MessageEmbed().setColor("#2b00ff").setDescription(`<a:conay:856883094907912223> Başarıyla **<@${user}>** adlı kullanıcı sunucudan yasaklandı!`))
};

exports.conf = {
    aliases: ["force-ban","FORCEBAN","FORCE-BAN","idban","id-ban"]
};

exports.help = {
    name: 'forceban'
};