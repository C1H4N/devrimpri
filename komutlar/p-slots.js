const db = require("quick.db");
const Discord = require('discord.js');
const Spectrum = new Set();
const slotItems = ["<a:saturn:699130788846764145>", "<a:diabots:821358140535865356>", "<a:devrimlogo:804385665424293908>", "<a:ystar:866596828509503508>", "<a:starr:695166292549697536>", "<a:star:814404636583788554>",  "<a:cheer:695166292595965983>", "<a:gstar:853566266794704946>", "<a:mstar:697883464401420438>"];

module.exports.run = async (bot, message, args) => {
 if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }
  

    let user = message.author;
    let moneydb = await db.fetch(`para_${message.author.id}`)
    let money = parseInt(args[0] ) 
    
    let win = false;

    let moneymore = new Discord.MessageEmbed()
    .setColor("#2b00ff")
    .setDescription(`<a:cred:856883111210909736> **Sahip olduğun paradan daha fazlası ile oynayamazsın!**`);

    let moneyhelp = new Discord.MessageEmbed()
    .setColor("#2b00ff")
    .setDescription(`<a:cred:856883111210909736> **Kaç parayla oynayacağını yazmayı unuttun!**`);

    if (!money) return message.channel.send(moneyhelp);
    if (money > moneydb) return message.channel.send(moneymore);


    let number = []
    for (i = 0; i < 3; i++) { number[i] = Math.floor(Math.random() * slotItems.length); }

    if (number[0] == number[1] && number[1] == number[2]) { 
        money *= 5
        win = true;
    } else if (number[0] == number[1] || number[0] == number[2] || number[1] == number[2]) { 
        money *= 2
        win = true;
    }

    if (win) {
        let slotsEmbed1 = new Discord.MessageEmbed()
            .setDescription(`**Oyuncu:** <@${message.author.id}>\n\n${slotItems[number[0]]} | ${slotItems[number[1]]} | ${slotItems[number[2]]}\n\n<a:conay:856883094907912223> Tebrikler **${money}**<a:devrimcoins:814390419030147122> Kazandın!`)
            .setColor("#2b00ff")
        message.inlineReply(slotsEmbed1)
        db.add(`para_${message.author.id}`, money)
    } else {
        let slotsEmbed = new Discord.MessageEmbed()
            .setDescription(`**Oyuncu:** <@${message.author.id}>\n\n${slotItems[number[0]]} | ${slotItems[number[1]]} | ${slotItems[number[2]]}\n\n<a:cred:856883111210909736> Maalesef **${money}**<a:devrimcoins:814390419030147122> Kaybettin!`)
            .setColor("#2b00ff")
        message.inlineReply(slotsEmbed)
        db.subtract(`para_${message.author.id}`, money)
    }
    }

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["SLOTS","SLOT","slots"],
  permLevel: 0
};
exports.help = {
  name: 'slot',
  description: '',
  usage: 'alkış'
};