const Discord = require('discord.js');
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
  

  var guild = message.guild;
  var banlayan = message.author.tag;
  let banxx = await message.guild.fetchBans();
 
  if (!message.member.hasPermission("BAN_MEMBERS")) return message.inlineReply("<a:cred:856883111210909736> Bu komutu kullanabilmek için `Üyeleri Yasakla` yetkisine sahip olman gerek!");
 
  var kisi = message.mentions.users.first() || client.users.resolve(args[0]) || client.users.cache.find(u => u.username === args[0]) || client.users.cache.get(args[0]);
  if(!kisi) return message.inlineReply(new Discord.MessageEmbed()
        .setDescription("<a:cred:856883111210909736> **Yasaklanacak kişiyi etiketlemeyi unuttun!**\n<a:conay:856883094907912223> **Doğru kullanım:** `.ban @Cihan <sebep>`")
        .setColor("#2b00ff"));
 var sebeb = args.slice(1).join(" ");
const embedssd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription('<a:cred:856883111210909736> **Bu kullanıcı senden daha üst veya aynı rolde olduğu için yasaklayamazsın.**')
if (message.guild.members.cache.has(kisi.id) && message.guild.members.cache.get(kisi.id).roles.highest.position >= message.member.roles.highest.position && message.member.id != message.guild.owner.id) return message.inlineReply(embedssd);
const embeqqdd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription('<a:cred:856883111210909736> **Bu kullanıcıyı sunucudan banlayamam.**') 
if (message.guild.members.cache.has(kisi.id) && !message.guild.members.cache.get(kisi.id).bannable) return message.inlineReply(embeqqdd);

    if(message.author == kisi) return message.inlineReply("<a:cred:856883111210909736> **Kendini Yasaklayamazsın!**").then(message => message.delete({ timeout: 5000 }));
    if (banxx.get(kisi.id)) return message.inlineReply("<a:cred:856883111210909736> **Kişi Zaten Yasaklanmış!**").then(message => message.delete({ timeout: 5000 }));
const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **Başarıyla ${kisi} sunucudan yasaklandı.**`)
const eembedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **Başarıyla ${kisi} sunucudan yasaklandı.\n\n<a:conay:856883094907912223> Nedeni: ${sebeb}**`)
 var now = new Date()
 if (!sebeb) {
         try {
          
          message.inlineReply(embedd)
          guild.members.ban(kisi, { reason: sebeb/*, days: gun*/});
        } catch (error) {
          message.inlineReply("<a:cred:856883111210909736> Bir Sorun Oldu Lütfen Botun Geliştiricisi ile İletişime Geçiniz!")
          console.log(error)
        }
 } else {
 try {
   
   message.inlineReply(eembedd)
   guild.members.ban(kisi, { reason: sebeb/*, days: gun*/});
 } catch (error) {
   message.inlineReply("<a:cred:856883111210909736> Bir Sorun Oldu Lütfen Botun Geliştiricisi ile İletişime Geçiniz!")
   console.log(error)
 }

 }
};


exports.conf = {
  aliases: ["BAN","BANNED","banla","BANLA","yasakla","YASAKLA"],
  permLevel: 3
};

exports.help = {
  name: 'ban',
  description: 'Botun Pingini Gösterir !',
  usage: 'ban'
};