const Discord = require('discord.js');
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
 let güvenlik = message.guild.verificationLevel
  if(güvenlik === "NONE") güvenlik = "Yok"
    if(güvenlik === "LOW") güvenlik = "Düşük"
      if(güvenlik === "MEDIUM") güvenlik = "Orta"
   if(güvenlik === "HIGH") güvenlik = "Yüksek"
     if(güvenlik === "VERY_HIGH") güvenlik = " En Yüksek"
     const voiceChannels = message.guild.channels.cache.filter(c => c.type === 'voice');
    let count = 0

  let guild = message.guild;
     let botlar = message.guild.members.cache.filter(m => m.user.bot).size;
    let textChannels = message.guild.channels.cache.filter(m => m.type == "text").size;
    for (const [id, voiceChannel] of voiceChannels) count += voiceChannel.members.size;
  let  çevrimiçi = message.guild.members.cache.filter(m => !m.user.bot && m.user.presence.status !== "offline").size
    const embed = new Discord.MessageEmbed()
        .setColor("#2b00ff")
        
    
        .addField(`<a:conay:856883094907912223> **Toplam Üye Sayısı**`,`» **${message.guild.memberCount}**`)

.addField(`<a:conay:856883094907912223> **Bot Sayısı**`,`» **${botlar}**`)
    
      .addField(`<a:conay:856883094907912223> **Güvenlik Seviyesi**`,`» **${güvenlik}**`)
    
        .addField(`<a:conay:856883094907912223>  **Yazı Kanalları**`, `» **${textChannels}**`)
    
        .addField(`<a:conay:856883094907912223> **Ses Kanalları**`, `» **${voiceChannels.size}**`)
    
        .addField(`<a:conay:856883094907912223> **Roller**`,`»  **${message.guild.roles.cache.size}**`)
    
        .addField(`<a:conay:856883094907912223> **Emojiler**`,`»  **${message.guild.emojis.cache.size}**`)
    
       .addField(`<a:conay:856883094907912223> **Boost Seviyesi**`,`»  **${message.guild.premiumTier}/3**`)
    
        .addField(`<a:conay:856883094907912223> **Boost Sayısı**`,`»  **${message.guild.premiumSubscriptionCount}**`)

    message.channel.send(embed);

} 


exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ['say',"SAY"],
    permLevel: 0
};

exports.help = {
    name: 'say',
    description: 'Say',
    usage: 'say'
}