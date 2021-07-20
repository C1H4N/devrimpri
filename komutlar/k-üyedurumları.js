const Discord = require('discord.js')

exports.run = async (cleint, message, bot, args) => {

let sadecebot = message.guild.members.cache.filter(m => m.user.bot).size;
let sadeceüye = message.guild.memberCount;
let totalüye = sadeceüye - sadecebot;

const kullanıcıdurumu = new Discord.MessageEmbed()
.setColor(`#2b00ff`)
.setDescription(`<a:onn:695179974663078009> Aktif: **${message.guild.members.cache.filter(m => !m.user.bot && m.user.presence.status !== "offline").size}**\n<a:idle:867035523906535464> Boşta: **${message.guild.members.cache.filter(i => i.presence.status === 'idle').size}**\n<a:off:695180090715406418> Rahatsız Etmeyin: **${message.guild.members.cache.filter(dnd => dnd.presence.status === 'dnd').size}**\n<a:offline:867036665746161684> Çevrimdışı: **${message.guild.members.cache.filter(off => off.presence.status === 'offline').size}**\n\n<:DiscordBot1:866747319529242634><:DiscordBot2:866747307499585568> Bot: **${sadecebot}** `)
.setFooter(`Toplam Kullanıcı Sayısı: ${totalüye}`)
message.channel.send(kullanıcıdurumu)
}
exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ["üye-durumları","ÜYEDURUMLARI","ÜYE-DURUMLARI"],
    permLevel: 0
}
exports.help = {
    name: "üyedurumları",
     description: 'Sunucudaki kullanıcı istatistiklerini sergiler.',
    usage: '${orefix}kullanıcıdurumu',
} //plasmic code - 