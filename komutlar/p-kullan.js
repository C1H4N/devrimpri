const discord = require("discord.js"),
client = new discord.Client();
const db = require('quick.db')
const Spectrum = new Set();
const bt = require('best-tools');
exports.run = async(client, message, args) => {
 if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `10` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 10000);// milisaniye cinsinden
    }
    if(!args[0]) return message.inlineReply(`<a:cred:856883111210909736> <@${message.author.id}>, **Lütfen bir eşya belirt!**\n<a:conay:856883094907912223> **Eşyaları bilmiyorsan** \`.çanta\` **yazabilirsiniz.**`)

if(args[0] == "silah") {
    let silah = db.fetch(`silah_${message.author.id}`)
    if(silah == silah) {var silahvar = silah}
    if(silah == undefined) {var silahvar = "0"}
    const engin = new discord.MessageEmbed()
    .setColor('#2b00ff')
    .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **çantanda Silah olmadığı için kullanamazsın!**\n<a:conay:856883094907912223> **Satın almak için:** \`.satın-al silah\`\n<a:conay:856883094907912223> **Çantana bakmak için:** \`.çanta\``)
    if(silah == undefined) return message.channel.send(engin)
    if(silahvar > 0) {
        let miktar = (bt.rastgele("500", "pozitif"))
        var sebep = ["aslan avlayıp sattı","kuş avlayıp sattı","zürafa avlayıp sattı","kaplan avlayıp sattı","bukalemon avlayıp sattı","çita avlayıp sattı","maymun avlayıp sattı"]
        var sebepsonuç = sebep[Math.floor(Math.random() * sebep.length)];
        db.add(`para_${message.author.id}`, miktar)
        const embed = new discord.MessageEmbed()
        .setColor('#2b00ff')
        .setDescription(`<a:conay:856883094907912223> **${message.author.username},** ${sebepsonuç} ve **${miktar}**<a:devrimcoins:814390419030147122> kazandı!`)
    return message.channel.send(embed)
    }
}
if(args[0] == "balta") {
    let balta = db.fetch(`balta_${message.author.id}`)
    if(balta == balta) {var baltavar = balta}
    if(balta == undefined) {var baltavar = "0"}
    const engin = new discord.MessageEmbed()
    .setColor('#2b00ff')
    .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **çantanda Balta olmadığı için kullanamazsın!**\n<a:conay:856883094907912223> **Satın almak için:** \`.satın-al balta\`\n<a:conay:856883094907912223> **Çantana bakmak için:** \`.çanta\``)
    if(balta == undefined) return message.channel.send(engin)
    if(baltavar > 0) {
        let miktar = (bt.rastgele("300", "pozitif"))
        var sebep = ["ağaç kesti","odun kesti","ormanı budadı"]
        var sebepsonuç = sebep[Math.floor(Math.random() * sebep.length)];
        db.add(`para_${message.author.id}`, miktar)
        const embed = new discord.MessageEmbed()
.setColor('#2b00ff')
        .setDescription(`<a:conay:856883094907912223> **${message.author.username},** ${sebepsonuç} ve **${miktar}**<a:devrimcoins:814390419030147122> kazandı!`)
    return message.channel.send(embed)
    }
}
if(args[0] == "olta") {
    let olta = db.fetch(`olta_${message.author.id}`)
    if(olta == olta) {var oltavar = olta}
    if(olta == undefined) {var oltavar = "0"}
    const engin = new discord.MessageEmbed()
    .setColor('#2b00ff')
    .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **çantanda Olta olmadığı için kullanamazsın!**\n<a:conay:856883094907912223> **Satın almak için:** \`.satın-al olta\`\n<a:conay:856883094907912223> **Çantana bakmak için:** \`.çanta\``)
    if(olta == undefined) return message.channel.send(engin)
    if(oltavar > 0) {
        let miktar = (bt.rastgele("300", "pozitif"))
        var sebep = ["sazan avladı","istavrit avladı","hamsi avladı","levrek avladı","balina avladı"]
        var sebepsonuç = sebep[Math.floor(Math.random() * sebep.length)];
        db.add(`para_${message.author.id}`, miktar)
        const embed = new discord.MessageEmbed()
        .setColor('#2b00ff')
        .setDescription(`<a:conay:856883094907912223> **${message.author.username},** ${sebepsonuç} ve **${miktar}**<a:devrimcoins:814390419030147122> kazandı!`)
    return message.channel.send(embed)
    }
}

}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["KULLAN","USE","use"],
  permLevel: 0
};
exports.help = {
  name: 'kullan',
  description: '',
  usage: 'alkış'
};