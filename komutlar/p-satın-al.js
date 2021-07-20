const discord = require("discord.js"),
client = new discord.Client();
const db = require('quick.db')

exports.run = async(client, message, args) => {
    if(!args[0]) return message.inlineReply(`<a:cred:856883111210909736> **Lütfen bir eşya belirt!**\n<a:conay:856883094907912223> **Eşyaları bilmiyorsan** \`.market\` **yazabilirsiniz.**`)
    db.add(`bankakapasite_${message.author.id}`, 30)
if(args[0] == "olta") {
    let para = db.fetch(`para_${message.author.id}`)
    if(para == para) {var enginar = para}
    if(para == undefined) {var enginar = "0"}
    const embed = new discord.MessageEmbed()
    .setColor("#2b00ff")
    .setDescription(`<a:cred:856883111210909736> **Yeterli paran yok!**`)
    if(para < 8000) return message.channel.send(embed)
    if(para >= 8000) {
        db.add(`para_${message.author.id}`, -8000)
        db.add(`olta_${message.author.id}`, 1)
        const embed = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:conay:856883094907912223> **${message.author.username},** tam **8.000**<a:devrimcoins:814390419030147122> vererek **olta** satın aldı!`)
    return message.channel.send(embed)
    }
}
if(args[0] == "kilit") {
    let para = db.fetch(`para_${message.author.id}`)
    if(para == para) {var enginar = para}
    if(para == undefined) {var enginar = "0"}
    const embed = new discord.MessageEmbed()
    .setColor("#2b00ff")
    .setDescription(`<a:cred:856883111210909736> **Yeterli paran yok!**`)
    if(para < 50000) return message.channel.send(embed)
    if(para >= 50000) {
        db.add(`para_${message.author.id}`, -50000)
        db.add(`padlock_${message.author.id}`, 1)
        const embed = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:conay:856883094907912223> **${message.author.username},** tam **50.000**<a:devrimcoins:814390419030147122> vererek **Kilit** satın aldın!`)
    return message.channel.send(embed)
    }
}
if(args[0] == "devrimcoin") {
    let para = db.fetch(`para_${message.author.id}`)
    if(para == para) {var enginar = para}
    if(para == undefined) {var enginar = "0"}
    const embed = new discord.MessageEmbed()
    .setColor("#2b00ff")
    .setDescription(`<a:cred:856883111210909736> **Yeterli paran yok!**`)
    if(para < 15000000) return message.channel.send(embed)
    if(para >= 15000000) {
        db.add(`para_${message.author.id}`, -15000000)
        db.add(`devrimcoin_${message.author.id}`, 1)
        const embed = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:conay:856883094907912223> **${message.author.username},** tam **15.000.000**<a:devrimcoins:814390419030147122> vererek **Devrimcoin** satın aldı!`)
    return message.channel.send(embed)
    }
}
if(args[0] == "araba") {
    let para = db.fetch(`para_${message.author.id}`)
    if(para == para) {var enginar = para}
    if(para == undefined) {var enginar = "0"}
    const embed = new discord.MessageEmbed()
    .setColor("#2b00ff")
    .setDescription(`<a:cred:856883111210909736> **Yeterli paran yok!**`)
    if(para < 200000) return message.channel.send(embed)
    if(para >= 200000) {
        db.add(`para_${message.author.id}`, -200000)
        db.add(`araba_${message.author.id}`, 1)
        const embed = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:conay:856883094907912223> **${message.author.username},** tam **200.000**<a:devrimcoins:814390419030147122> vererek **Araba** satın aldı!`)
    return message.channel.send(embed)
    }
}
if(args[0] == "balta") {
    let para = db.fetch(`para_${message.author.id}`)
    if(para == para) {var enginar = para}
    if(para == undefined) {var enginar = "0"}
    const embed = new discord.MessageEmbed()
   .setColor("#2b00ff")
    .setDescription(`<a:cred:856883111210909736> **Yeterli paran yok!**`)
    if(para < 8000) return message.channel.send(embed)
    if(para >= 8000) {
        db.add(`para_${message.author.id}`, -8000)
        db.add(`balta_${message.author.id}`, 1)
        const embed = new discord.MessageEmbed()
       .setColor("#2b00ff")
        .setDescription(`<a:conay:856883094907912223> **${message.author.username},** tam **8.000**<a:devrimcoins:814390419030147122> vererek **balta** satın aldı!`)
    return message.channel.send(embed)
    }
}
if(args[0] == "uçak") {
    let para = db.fetch(`para_${message.author.id}`)
    if(para == para) {var enginar = para}
    if(para == undefined) {var enginar = "0"}
    const embed = new discord.MessageEmbed()
   .setColor("#2b00ff")
    .setDescription(`<a:cred:856883111210909736> **Yeterli paran yok!**`)
    if(para < 1000000) return message.channel.send(embed)
    if(para >= 1000000) {
        db.add(`para_${message.author.id}`, -1000000)
        db.add(`ucak_${message.author.id}`, 1)
        const embed = new discord.MessageEmbed()
       .setColor("#2b00ff")
        .setDescription(`<a:conay:856883094907912223> **${message.author.username},** tam **1.000.000**<a:devrimcoins:814390419030147122> vererek **uçak** satın aldı!`)
    return message.channel.send(embed)
    }
}
if(args[0] == "etherium") {
    let para = db.fetch(`para_${message.author.id}`)
    if(para == para) {var enginar = para}
    if(para == undefined) {var enginar = "0"}
    const embed = new discord.MessageEmbed()
   .setColor("#2b00ff")
    .setDescription(`<a:cred:856883111210909736> **Yeterli paran yok!**`)
    if(para < 25000) return message.channel.send(embed)
    if(para >= 25000) {
        db.add(`para_${message.author.id}`, -25000)
        db.add(`etherium_${message.author.id}`, 1)
        const embed = new discord.MessageEmbed()
       .setColor("#2b00ff")
        .setDescription(`<a:conay:856883094907912223> **${message.author.username},** tam **25.000**<a:devrimcoins:814390419030147122> vererek **etherium** satın aldı!`)
    return message.channel.send(embed)
    }
}
if(args[0] == "bitcoin") {
    let para = db.fetch(`para_${message.author.id}`)
    if(para == para) {var enginar = para}
    if(para == undefined) {var enginar = "0"}
    const embed = new discord.MessageEmbed()
   .setColor("#2b00ff")
    .setDescription(`<a:cred:856883111210909736> **Yeterli paran yok!**`)
    if(para < 10000000) return message.channel.send(embed)
    if(para >= 10000000) {
        db.add(`para_${message.author.id}`, -10000000)
        db.add(`bitcoin_${message.author.id}`, 1)
        const embed = new discord.MessageEmbed()
       .setColor("#2b00ff")
        .setDescription(`<a:conay:856883094907912223> **${message.author.username},** tam **10.000.000**<a:devrimcoins:814390419030147122> vererek **Bitcoin** satın aldı!`)
    return message.channel.send(embed)
    }
}
if(args[0] == "silah") {
    let para = db.fetch(`para_${message.author.id}`)
    if(para == para) {var enginar = para}
    if(para == undefined) {var enginar = "0"}
    const embed = new discord.MessageEmbed()
    .setColor("#2b00ff")
    .setDescription(`<a:cred:856883111210909736> **Yeterli paran yok!**`)
    if(para < 10000) return message.channel.send(embed)
    if(para >= 10000) {
        db.add(`para_${message.author.id}`, -10000)
        db.add(`silah_${message.author.id}`, 1)
        const embed = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:conay:856883094907912223> **${message.author.username},** tam **10.000**<a:devrimcoins:814390419030147122> vererek **silah** satın aldı!`)
    return message.channel.send(embed)
    }
}

if(args[0] == "dogecoin") {
    let para = db.fetch(`para_${message.author.id}`)
    if(para == para) {var enginar = para}
    if(para == undefined) {var enginar = "0"}
    const embed = new discord.MessageEmbed()
    .setColor("#2b00ff")
    .setDescription(`<a:cred:856883111210909736> **Yeterli paran yok!**`)
    if(para < 15000) return message.channel.send(embed)
    if(para >= 15000) {
        db.add(`para_${message.author.id}`, -15000)
        db.add(`dogecoin_${message.author.id}`, 1)
        const embed = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:conay:856883094907912223> **${message.author.username},** tam **15.000**<a:devrimcoins:814390419030147122> vererek **dogecoin** satın aldı!`)
    return message.channel.send(embed)
    }
}

if(args[0] == "ev") {
    let para = db.fetch(`para_${message.author.id}`)
    if(para == para) {var enginar = para}
    if(para == undefined) {var enginar = "0"}
    const embed = new discord.MessageEmbed()
    .setColor("#2b00ff")
    .setDescription(`<a:cred:856883111210909736> **Yeterli paran yok!**`)
    if(para < 100000) return message.channel.send(embed)
    if(para >= 100000) {
        db.add(`para_${message.author.id}`, -100000)
        db.add(`ev_${message.author.id}`, 1)
        const embed = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:conay:856883094907912223> **${message.author.username},** tam **100.000**<a:devrimcoins:814390419030147122> vererek **ev** satın aldı!`)
    return message.channel.send(embed)
    }
}


}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["SATIN-AL","SATINAL","satınal"],
  permLevel: 0
};
exports.help = {
  name: 'satın-al',
  description: '',
  usage: 'alkış'
};