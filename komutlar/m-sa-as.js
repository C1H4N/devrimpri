const Discord = require('discord.js');

const db = require('quick.db');

const ayarlar = require('../ayarlar.json')
const Spectrum = new Set();
 

var p = ayarlar.prefix;

 

exports.run = async (bot, message, args) => {
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 4000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 

 

    if (!message.member.hasPermission('ADMINISTRATOR')) return message.inlineReply(`<a:cred:856883111210909736> **Bu komutu kullanabilmek için** "\`Yönetici\`" **yetkisine sahip olmalısın.**`);

 const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription('<a:cred:856883111210909736> **Bir seçenek belirtin!**\n<a:conay:856883094907912223> **Doğru kullanım:** \`.sa-as aç/kapat\`')

    if (!args[0]) return message.inlineReply(embedd);

 

    if (args[0] == 'aç') {

        var durum = await db.fetch(`saas_${message.guild.id}`)     
const embeddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription("<a:cred:856883111210909736> **Sa-As sistemi zaten açılmış!**\n<a:conay:856883094907912223> **Kapatmak için:** `.sa-as kapat`")       

        if (durum == "acik") return message.inlineReply(embeddd);

        db.set(`saas_${message.guild.id}`, 'acik')
const embedddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **Sa-As sistemi başarıyla açıldı!**\n<a:conay:856883094907912223> **Kapatmak için:** \`.sa-as kapat\``)

        message.inlineReply(embedddd)

    }

 

    if (args[0] == 'kapat') {

        var durum = await db.fetch(`saas_${message.guild.id}`) 
const eembedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription("<a:cred:856883111210909736> **Sa-As sistemi zaten kapalı!**\n<a:conay:856883094907912223> **Açmak için:** `.sa-as aç`")           

        if (durum == "kapali") return message.inlineReply(eembedd);

        db.set(`saas_${message.guild.id}`, 'kapali')
const eeembedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **Sa-As sistemi başarıyla kapatıldı!**\n<a:conay:856883094907912223> **Açmak için:** \`.sa-as aç\``)  

        message.inlineReply(eeembedd)

    }

 

}

 

exports.conf = {

    enabled: true,

    guildOnly: false,

    aliases: ['sa-as',"SAAS","SA-AS","saas"],

    permLevel: 2

}

 

exports.help = {

    name: 'sa-as',

    description: 'Botun Sa Yazana Cevap Versin mi Vermesin mi?',

    usage: 'sa-as aç/kapat'

}

