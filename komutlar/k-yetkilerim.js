const Discord = require('discord.js');

const Spectrum = new Set();
exports.run = (client, msg, args) => {
  if (Spectrum.has(msg.author.id)) {
           return msg.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(msg.author.id);
        setTimeout(() => {
        
          Spectrum.delete(msg.author.id);
        }, 6000);// milisaniye cinsinden
    } 


let x;
    let x2;
    let x3;
    let x4;
    let x5;
    let x6;
    let x7;
    let x8;
    let x9;
    let x10;
    let x11;
let x12;
    let x13;
    let x14;
    let x15;
    let x16;
    let x17;
    let x18;
    let x19;
    let x20;
    let x21;
    let x22;
let x23;
let x24;
let x25;
let x26;
let x27;
let x28;
let x29;
let x30;
let x31;
    
    //yönetici
    if (msg.member.hasPermission("ADMINISTRATOR")) x = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("ADMINISTRATOR")) x = "<a:cred:856883111210909736> "
    
    //Denetim kaydı
    if (msg.member.hasPermission("VIEW_AUDIT_LOG")) x2 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("VIEW_AUDIT_LOG")) x2 = "<a:cred:856883111210909736> "
    
    //Sunucuyu yönet
    if (msg.member.hasPermission("MANAGE_GUILD")) x3 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("MANAGE_GUILD")) x3 = "<a:cred:856883111210909736> "
    
    //Rolleri yönet
    if (msg.member.hasPermission("MANAGE_ROLES")) x4 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("MANAGE_ROLES")) x4 = "<a:cred:856883111210909736> "
    
    //Kanalları yönet
    if (msg.member.hasPermission("MANAGE_CHANNELS")) x5 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("MANAGE_CHANNELS")) x5 = "<a:cred:856883111210909736> "
    
    //üyeleri at
    if (msg.member.hasPermission("KICK_MEMBERS")) x6 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("KICK_MEMBERS")) x6 = "<a:cred:856883111210909736> "
    
    //üyeleri yasakla
    if (msg.member.hasPermission("BAN_MEMBERS")) x7 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("BAN_MEMBERS")) x7 = "<a:cred:856883111210909736> "
    
    //mesajları yönet
    if (msg.member.hasPermission("MANAGE_MESSAGES")) x8 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("MANAGE_MESSAGES")) x8 = "<a:cred:856883111210909736> "
    
    //kullanıcı adlarını yönet
    if (msg.member.hasPermission("MANAGE_NICKNAMES")) x9 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("MANAGE_NICKNAMES")) x9 = "<a:cred:856883111210909736> "
    
    //emojileri yönet
    if (msg.member.hasPermission("MANAGE_EMOJIS")) x10 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("MANAGE_EMOJIS")) x10 = "<a:cred:856883111210909736> "
    
    //webhookları yönet
    if (msg.member.hasPermission("MANAGE_WEBHOOKS")) x11 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("MANAGE_WEBHOOKS")) x11 = "<a:cred:856883111210909736> "


if (msg.member.hasPermission("SEND_MESSAGES")) x13 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("SEND_MESSAGES")) x13 = "<a:cred:856883111210909736> "
  
if (msg.member.hasPermission("EMBED_LINKS")) x14 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("EMBED_LINKS")) x14 = "<a:cred:856883111210909736> "
  
if (msg.member.hasPermission("ATTACH_FILES")) x15 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("ATTACH_FILES")) x15 = "<a:cred:856883111210909736> "
  
if (msg.member.hasPermission("ADD_REACTIONS")) x16 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("ADD_REACTIONS")) x16 = "<a:cred:856883111210909736> "
  
if (msg.member.hasPermission("USE_EXTERNAL_EMOJIS")) x17 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("USE_EXTERNAL_EMOJIS")) x17 = "<a:cred:856883111210909736> "

if (msg.member.hasPermission("MENTION_EVERYONE")) x18 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("MENTION_EVERYONE")) x18 = "<a:cred:856883111210909736> "
  
if (msg.member.hasPermission("CREATE_INSTANT_INVITE")) x19 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("CREATE_INSTANT_INVITE")) x19 = "<a:cred:856883111210909736> "
  
if (msg.member.hasPermission("CHANGE_NICKNAME")) x20 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("CHANGE_NICKNAME")) x20 = "<a:cred:856883111210909736> "

if (msg.member.hasPermission("VIEW_GUILD_INSIGHTS")) x21 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("VIEW_GUILD_INSIGHTS")) x21 = "<a:cred:856883111210909736> "

if (msg.member.hasPermission("READ_MESSAGE_HISTORY")) x22 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("READ_MESSAGE_HISTORY")) x22 = "<a:cred:856883111210909736> "


if (msg.member.hasPermission("SEND_TTS_MESSAGES")) x23 = "<a:conay:856883094907912223>"
    if (!msg.member.hasPermission("SEND_TTS_MESSAGES")) x23 = "<a:cred:856883111210909736> "




     const embed = new Discord.MessageEmbed()
  .setColor('#2b00ff')
     
     .setTitle("Genel İzinler")
    .setDescription(`${x} Yönetici\n${x2} Denetim kaydını görüntüle\n${x3} Sunucuyu yönet\n${x4} Rolleri yönet\n${x5} Kanalları yönet\n${x6} Üyeleri at\n${x7} Üyeleri yasakla\n${x9} Kullanıcı adlarını yönet\n${x10} Emojileri yönet\n${x11} Webhook'ları yönet\n${x19} Davet oluşturma\n${x20} İsim değiştirme\n${x21} Sunucu istatistiklerini görme`);
  
 msg.channel.send(embed);
const text = new Discord.MessageEmbed()
  .setColor('#2b00ff')
     
     .setTitle("Yazı İzinleri")
    .setDescription(`${x13} Mesaj Gönder\n${x14} Bağlantı gönder\n${x15} Dosya gönder\n${x16} Tepki ekleme\n${x17} Harici emoji kullanma\n${x18} Everyone & Here bahsedebilme\n${x8} Mesajları yönet\n${x22} Mesaj geçmişini oku\n${x23} TTS mesajları gönder`);
  
 msg.channel.send(text);

  
};


exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ['yetkilerim',"YETKİLERİM","YETKİM","yetkim","yetkiler"],
  permLevel: 0,
    kategori: "kullanıcı"
};

exports.help = {
  name: 'yetkilerim',
  description: 'Komutu kullandığınız sunucudaki yetkilerinizi/izinlerinizi gösterir.',
  usage: 'yetkilerim'
};