const discord = require('discord.js');
exports.run = async(client, message, args) => {
    let user;

  if (message.mentions.users.first()) {
      user = message.mentions.users.first();
    } else {
        user = message.author;
    }

    const member = message.guild.member(user);

    message.author || message.mentions.users.first()
    let flaggie = user.flags
    if((flaggie.any('VERIFIED_BOT'))) {var bot = "<a:conay:856883094907912223>"}
    if(!(flaggie.any('VERIFIED_BOT'))) {var bot = "<a:cred:856883111210909736>"}
if((flaggie.any('TEAM_USER'))) {var mod = "<a:conay:856883094907912223>"}
    if(!(flaggie.any('TEAM_USER'))) {var mod = "<a:cred:856883111210909736>"}
if((flaggie.any('BUGHUNTER_LEVEL_1'))) {var bug1 = "<a:conay:856883094907912223>"}
    if(!(flaggie.any('BUGHUNTER_LEVEL_1'))) {var bug1 = "<a:cred:856883111210909736>"}
if((flaggie.any('BUGHUNTER_LEVEL_2'))) {var bug2 = "<a:conay:856883094907912223>"}
    if(!(flaggie.any('BUGHUNTER_LEVEL_2'))) {var bug2 = "<a:cred:856883111210909736>"}
if((flaggie.any('DISCORD_EMPLOYEE'))) {var staff = "<a:conay:856883094907912223>"}
    if(!(flaggie.any('DISCORD_EMPLOYEE'))) {var staff = "<a:cred:856883111210909736>"}
    if((flaggie.any('PARTNERED_SERVER_OWNER'))) {var partner = "<a:conay:856883094907912223>"}
    if(!(flaggie.any('PARTNERED_SERVER_OWNER'))) {var partner = "<a:cred:856883111210909736>"}
    if((flaggie.any('HOUSE_BRILLIANCE'))) {var brillance = "<a:conay:856883094907912223>"}
    if(!(flaggie.any('HOUSE_BRILLIANCE'))) {var brillance = "<a:cred:856883111210909736>"}
    if((flaggie.any('HOUSE_BRAVERY'))) {var bravery = "<a:conay:856883094907912223>"}
    if(!(flaggie.any('HOUSE_BRAVERY'))) {var bravery = "<a:cred:856883111210909736>"}
    if((flaggie.any('HOUSE_BALANCE'))) {var balance = "<a:conay:856883094907912223>"}
    if(!(flaggie.any('HOUSE_BALANCE'))) {var balance = "<a:cred:856883111210909736>"}
    if((flaggie.any('EARLY_SUPPORTER'))) {var early = "<a:conay:856883094907912223>"}
    if(!(flaggie.any('EARLY_SUPPORTER'))) {var early = "<a:cred:856883111210909736>"}
    if((flaggie.any('VERIFIED_DEVELOPER'))) {var devepoler = "<a:conay:856883094907912223>"}
    if(!(flaggie.any('VERIFIED_DEVELOPER'))) {var devepoler = "<a:cred:856883111210909736>"}
if((flaggie.any('HYPESQUAD_EVENTS'))) {var events = "<a:conay:856883094907912223>"}
    if(!(flaggie.any('HYPESQUAD_EVENTS'))) {var events = "<a:cred:856883111210909736>"}
    const embed = new discord.MessageEmbed()
    .setTitle(`${user.username} adlı kullanıcının rozetleri`)
    .setDescription(`<:DiscordPartner:866731543154262036> **Discord Partner:**${partner}\n\n<:DiscordBrilliance:866733943696654367> **HypeSquad Brillance:**${brillance}\n\n<:DiscordBravery:866733552602841138> **HypeSquad Bravery:**${bravery}\n\n<:DiscordBalance:866732655529164840> **HypeSquad Balance:**${balance}\n\n<:DiscordHypesquad:866736056430231553> **Hypesquad Etkinlikleri:**${events}\n\n<:DiscordEarlySupporter:866733102720876585> **Erken Nitro Destekçisi:**${early}\n\n<:DiscordEarlyDeveloper:866746179285680159> **Erken Onaylanmış Geliştirici:**${devepoler}\n\n<:DiscordBot1:866747319529242634><:DiscordBot2:866747307499585568> **Onaylı Bot:**${bot}\n\n<:DiscordStaff:853543776840187915> **Discord Yetkilisi:**${staff}\n\n<:DiscordBugHunter1:866750470432882767> **Hata Avcısı 1:**${bug1}\n\n<:DiscordBugHunter2:866750457196052502> **Hata Avcısı 2:**${bug2}\n\n<:DiscordCertifiedMod:866751951890677839> **Sertifikalı Moderatör:**${mod}`)
    .setColor('2b00ff')
    return message.channel.send(embed)
};
exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ["rozetbilgi","ROZET-BİLGİ","ROZETBİLGİ","ROZETLER","rozetler","badges"],
    permLevel: 0
  };
  
  exports.help = {
      name: "rozet-bilgi"
  };