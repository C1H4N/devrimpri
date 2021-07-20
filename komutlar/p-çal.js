const discord = require("discord.js");
const db = require("quick.db");
const talkedRecently = new Set();
const Spectrum = new Set();
const bt = require('best-tools');
exports.run = async(client, message, args) => {

 if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `30` Dakikada Bir Kullanabilirsiniz!" )
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 1800000);// milisaniye cinsinden
    }

    let kişi = message.mentions.users.first()
    let padlocksayı = db.fetch(`padlock_${kişi.id}`)
let parası = db.fetch(`para_${kişi.id}`)
    if(padlocksayı == padlocksayı) {var padlock = padlocksayı}
    if(padlocksayı == undefined) {var padlock = "0"}
    if(padlock > 0) {
        db.add(`padlock_${kişi.id}`, -1)
        const embed = new discord.MessageEmbed()
    .setColor("#2b00ff")
        .setDescription(`<a:cred:856883111210909736> <@${kişi.id}> adlı kullanıcıdan para çalmaya çalıştın fakat kişinin **Kiliti** olduğundan çalamadın!\n\n<a:conay:856883094907912223> <@${kişi.id}>'nin 1 kiliti **eksildi!**\n\n<:Kilit:853278883050553375> **${padlocksayı - 1}** Kiliti kaldı!`)
        
    return message.channel.send(embed)
    };
if(parası == 0) {
      
        const embed = new discord.MessageEmbed()
       .setColor("#2b00ff")
        .setDescription(`<a:cred:856883111210909736> **Maalesef hiç para çalamadın.**`)
        return message.channel.send(embed)

    }
    if(padlock == 0) {
        let para = db.fetch(`para_${kişi.id}`)
        if(para == para) {var enginar = para}
        if(para == undefined) {var enginar = "0"}
        //
        let eksilecek = (bt.rastgele(enginar / 6, "pozitif"))

        db.add(`para_${kişi.id}`, -eksilecek)
        db.add(`para_${message.author.id}`, eksilecek)

        const embed = new discord.MessageEmbed()
       .setColor("#2b00ff")
        .setDescription(`<a:conay:856883094907912223> **${message.author.username}**, <@${kişi.id}> adlı kişiden **${eksilecek}**<a:devrimcoins:814390419030147122> miktarında para çaldın!!!`)
        return message.channel.send(embed)

    }
}

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["ÇAL","rob","hırsızlık"],
  permLevel: 0
};

exports.help = {
  name: 'çal',
  description: '',
  usage: 'alkış'
};