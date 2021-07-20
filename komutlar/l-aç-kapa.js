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


    if (!message.member.hasPermission('ADMINISTRATOR')) return message.reply('<a:cred:856883111210909736> Bu komutu kullanabilmek için **Yönetici** yetkisine sahip olmalısın.');
 
    if (!args[0]) return message.reply(`<a:cred:856883111210909736> Kullanmak İçin: ${p}level-sistemi aç/kapat`).then(message => message.delete({ timeout: 7000 }));

    if (args[0] == 'aç') {

        var durum = await db.fetch(`levelsistemi${message.guild.id}`)            

        if (durum == "acik") return message.inlineReply("<a:cred:856883111210909736> **Level Sistemi Zaten Açılmış!**");

        db.set(`levelsistemi${message.guild.id}`, 'acik')

        message.inlineReply(`<a:conay:856883094907912223> **Level Sistemi Başarıyla Açıldı!**`)

    }

 

    if (args[0] == 'kapat') {

        var durum = await db.fetch(`levelsistemi${message.guild.id}`)            

        if (durum == "kapali") return message.inlineReply("<a:cred:856883111210909736> **Level Sistemi Zaten Kapalı!**");

        db.set(`levelsistemi${message.guild.id}`, 'kapali')

        message.inlineReply(`<a:evet:699131398170214501> **Level Sistemi başarıyla kapatıldı!**`)

    }

 

}

 

exports.conf = {

    enabled: true,

    guildOnly: false,

    aliases: ["levelsistemi","LEVELSİSTEMİ","LEVEL-SİSTEMİ"],

    permLevel: 2

}

 

exports.help = {

    name: 'level-sistemi',

    description: 'Botun Sa Yazana Cevap Versin mi Vermesin mi?',

    usage: 'sa-as aç/kapat'

}

