const discord = require("discord.js"),
client = new discord.Client();
const db = require('quick.db')
const bt = require('best-tools');
exports.run = async(client, message, args) => {
    if(!args[0]) return message.inlineReply(`<a:cred:856883111210909736> **Lütfen bir eşya belirt!**\n<a:conay:856883094907912223> **Sende olan eşyalarını bilmiyorsan** \`.çanta\` **yazabilirsiniz.**`)
   
    if(args[0] == "balta") {
        let balta = db.fetch(`balta_${message.author.id}`)
        if(balta == balta) {var baltavar = balta}
        if(balta == undefined) {var baltavar = "0"}
        const engin = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **çantanda Balta olmadığı için satamazsın!**\n<a:conay:856883094907912223> **Çantana bakmak için:** \`.çanta\``)
        if(balta == undefined) return message.channel.send(engin)
        if(baltavar > 0) {
            db.add(`balta_${message.author.id}`, -1)
            db.add(`para_${message.author.id}`, 5000)
            const embed = new discord.MessageEmbed()
          .setColor("#2b00ff")
            .setDescription(`<a:conay:856883094907912223> **${message.author.username},** Balta sattı ve **5000**<a:devrimcoins:814390419030147122> kazandı!`)
        return message.channel.send(embed)
        }
    }
if(args[0] == "araba") {
        let araba = db.fetch(`araba_${message.author.id}`)
        if(araba == araba) {var arabavar = araba}
        if(araba == undefined) {var arabavar = "0"}
        const engin = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **çantanda Balta olmadığı için satamazsın!**\n<a:conay:856883094907912223> **Çantana bakmak için:** \`.çanta\``)
        if(araba == undefined) return message.channel.send(engin)
        if(arabavar > 0) {
            db.add(`araba_${message.author.id}`, -1)
            db.add(`para_${message.author.id}`, 150000)
            const embed = new discord.MessageEmbed()
          .setColor("#2b00ff")
            .setDescription(`<a:conay:856883094907912223> **${message.author.username},** Araba sattı ve **150.000**<a:devrimcoins:814390419030147122> kazandı!`)
        return message.channel.send(embed)
        }
    }
if(args[0] == "uçak") {
        let ucak = db.fetch(`ucak_${message.author.id}`)
        if(ucak == ucak) {var ucakvar = ucak}
        if(ucak == undefined) {var ucakvar = "0"}
        const engin = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **çantanda Uçak olmadığı için satamazsın!**\n<a:conay:856883094907912223> **Çantana bakmak için:** \`.çanta\``)
        if(ucak == undefined) return message.channel.send(engin)
        if(ucakvar > 0) {
            db.add(`ucak_${message.author.id}`, -1)
            db.add(`para_${message.author.id}`, 750000)
            const embed = new discord.MessageEmbed()
          .setColor("#2b00ff")
            .setDescription(`<a:conay:856883094907912223> **${message.author.username},** Uçak sattı ve **750.000**<a:devrimcoins:814390419030147122> kazandı!`)
        return message.channel.send(embed)
        }
    }
 if(args[0] == "etherium") {
        let etherium = db.fetch(`etherium_${message.author.id}`)
let miktarsonuç = (bt.rastgele("30000", "pozitif"))
        if(etherium == etherium) {var etheriumvar = etherium}
        if(etherium == undefined) {var etheriumvar = "0"}
        const engin = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:cred:856883111210909736> **Çantanda Etherium olmadığı için satamazsın!**\n<a:conay:856883094907912223> **Çantana bakmak için:** \`.çanta\``)
        if(etherium == undefined) return message.channel.send(engin)
        if(etheriumvar > 0) {
            db.add(`etherium_${message.author.id}`, -1)
            db.add(`para_${message.author.id}`, miktarsonuç)
            const embed = new discord.MessageEmbed()
            .setColor("#2b00ff")
            .setDescription(`<a:conay:856883094907912223> **${message.author.username},** Etherium sattı ve **${miktarsonuç}**<a:devrimcoins:814390419030147122> kazandı!`)
        return message.channel.send(embed)
        }
    }
 if(args[0] == "bitcoin") {
        let bitcoin = db.fetch(`bitcoin_${message.author.id}`)
let miktarsonuç = (bt.rastgele("13000000", "pozitif"))
        if(bitcoin == bitcoin) {var bitcoinvar = bitcoin}
        if(bitcoin == undefined) {var bitcoinvar = "0"}
        const engin = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **Çantanda Bitcoin olmadığı için satamazsın!**\n<a:conay:856883094907912223> **Çantana bakmak için:** \`.çanta\``)
        if(bitcoin == undefined) return message.channel.send(engin)
        if(bitcoinvar > 0) {
            db.add(`bitcoin_${message.author.id}`, -1)
            db.add(`para_${message.author.id}`, miktarsonuç)
            const embed = new discord.MessageEmbed()
            .setColor("#2b00ff")
            .setDescription(`<a:conay:856883094907912223> **${message.author.username},** Bitcoin sattı ve **${miktarsonuç}**<a:devrimcoins:814390419030147122> kazandı!`)
        return message.channel.send(embed)
        }
    }
 if(args[0] == "devrimcoin") {
        let devrimcoin = db.fetch(`devrimcoin_${message.author.id}`)
let miktarsonuç = (bt.rastgele("16000000", "pozitif"))
        if(devrimcoin == devrimcoin) {var devrimcoinvar = devrimcoin}
        if(devrimcoin == undefined) {var devrimcoinvar = "0"}
        const engin = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **Çantanda Devrimcoin olmadığı için satamazsın!**\n<a:conay:856883094907912223> **Çantana bakmak için:** \`.çanta\``)
        if(devrimcoin == undefined) return message.channel.send(engin)
        if(devrimcoinvar > 0) {
            db.add(`devrimcoin_${message.author.id}`, -1)
            db.add(`para_${message.author.id}`, miktarsonuç)
            const embed = new discord.MessageEmbed()
            .setColor("#2b00ff")
            .setDescription(`<a:conay:856883094907912223> **${message.author.username},** Devrimcoin sattı ve **${miktarsonuç}**<a:devrimcoins:814390419030147122> kazandı!`)
        return message.channel.send(embed)
        }
    }
    if(args[0] == "olta") {
        let olta = db.fetch(`olta_${message.author.id}`)
        if(olta == olta) {var oltavar = olta}
        if(olta == undefined) {var oltavar = "0"}
        const engin = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **Çantanda Olta olmadığı için satamazsın!**\n<a:conay:856883094907912223> **Çantana bakmak için:** \`.çanta\``)
        if(olta == undefined) return message.channel.send(engin)
        if(oltavar > 0) {
            db.add(`olta_${message.author.id}`, -1)
            db.add(`para_${message.author.id}`, 5000)
            const embed = new discord.MessageEmbed()
         .setColor("#2b00ff")
            .setDescription(`<a:conay:856883094907912223> **${message.author.username},** Olta sattı ve **5000**<a:devrimcoins:814390419030147122> kazandı!`)
        return message.channel.send(embed)
        }
    }
    if(args[0] == "silah") {
        let silah = db.fetch(`silah_${message.author.id}`)
        if(silah == silah) {var silahvar = silah}
        if(silah == undefined) {var silahvar = "0"}
        const engin = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **Çantanda Silah olmadığı için satamazsın!**\n<a:conay:856883094907912223> **Çantana bakmak için:** \`.çanta\``)
        if(silah == undefined) return message.channel.send(engin)
        if(silahvar > 0) {
            db.add(`silah_${message.author.id}`, -1)
            db.add(`para_${message.author.id}`, 7000)
            const embed = new discord.MessageEmbed()
            .setColor("#2b00ff")
            .setDescription(`<a:conay:856883094907912223> **${message.author.username},** Silah sattı ve **7000**<a:devrimcoins:814390419030147122> kazandı!`)
        return message.channel.send(embed)
        }
    }
  if(args[0] == "dogecoin") {
        let dogecoin = db.fetch(`dogecoin_${message.author.id}`)
let miktarsonuç = (bt.rastgele("20000", "pozitif"))
        if(dogecoin == dogecoin) {var dogecoinvar = dogecoin}
        if(dogecoin == undefined) {var dogecoinvar = "0"}
        const engin = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **Çantanda Dogecoin olmadığı için satamazsın!**\n<a:conay:856883094907912223> **Çantana bakmak için:** \`.çanta\``)
        if(dogecoin == undefined) return message.channel.send(engin)
        if(dogecoinvar > 0) {
            db.add(`dogecoin_${message.author.id}`, -1)
            db.add(`para_${message.author.id}`, miktarsonuç)
            const embed = new discord.MessageEmbed()
            .setColor("#2b00ff")
            .setDescription(`<a:conay:856883094907912223> **${message.author.username},** Dogecoin sattı ve **${miktarsonuç}**<a:devrimcoins:814390419030147122> kazandı!`)
        return message.channel.send(embed)
        }
    }
   
if(args[0] == "ev") {
        let ev = db.fetch(`ev_${message.author.id}`)
        if(ev == ev) {var evvar = ev}
        if(ev == undefined) {var evvar = "0"}
        const engin = new discord.MessageEmbed()
        .setColor("#2b00ff")
        .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **Çantanda Ev olmadığı için satamazsın!**\n<a:conay:856883094907912223> **Çantana bakmak için:** \`.çanta\``)
        if(ev == undefined) return message.channel.send(engin)
        if(evvar > 0) {
            db.add(`ev_${message.author.id}`, -1)
            db.add(`para_${message.author.id}`, 75000)
            const embed = new discord.MessageEmbed()
          .setColor("#2b00ff")
            .setDescription(`<a:conay:856883094907912223> **${message.author.username},** ev sattı ve **75.000**<a:devrimcoins:814390419030147122> kazandı!`)
        return message.channel.send(embed)
        }
    }

}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["SAT"],
  permLevel: 0
};
exports.help = {
  name: 'sat',
  description: '',
  usage: 'alkış'
};