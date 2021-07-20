const discord = require('discord.js')
const db =  require('quick.db')

exports.run = async(client, message, args) => {
let user = message.author;
let argss = args[0]
let banka = db.fetch(`bank_${message.author.id}`)
if(banka == banka) {var bankapara = banka}
if(banka == undefined) {var bankapara = "0"}

if (args[0] == 'all') {
    let money = await db.fetch(`bank_${user.id}`)

    let embedbank = new discord.MessageEmbed()
    .setColor('#2b00ff')
    .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **Bankadan çekeceğiniz hiç paranız yok!**`)

    if(money === 0 || money === null) return message.inlineReply(embedbank)

    await db.subtract(`bank_${user.id}`, money)
    await db.add(`para_${user.id}`, money)
    let embed5 = new discord.MessageEmbed()
  .setColor("#2b00ff")
  .setDescription(`<a:conay:856883094907912223> <@${message.author.id}>, **Başarıyla tüm paranı bankadan çektin!**`);
  message.inlineReply(embed5)
  
  } else {

  let embed2 = new discord.MessageEmbed()
  .setColor("#2b00ff")
  .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **Bankadan çekilecek tutarı belirtmeyi unuttun!**`);
  
  if (!args[0]) {
      return message.inlineReply(embed2)
      .catch(err => console.log(err))
  }

if(Number(args[0]) < bankapara) {
    db.add(`bank_${message.author.id}`, -Number(argss))
    db.add(`para_${message.author.id}`, Number(argss))
    const embed = new discord.MessageEmbed()
     .setColor("#2b00ff")
    .setDescription(`<a:conay:856883094907912223> <@${message.author.id}>, Başarıyla **${argss}**<a:devrimcoins:814390419030147122> miktarda parayı bankadan çektin!`)
    return message.channel.send(embed)
}
if(Number(args[0]) == bankapara) {
    db.add(`bank_${message.author.id}`, -Number(argss))
    db.add(`para_${message.author.id}`, Number(argss))
    const embed = new discord.MessageEmbed()
     .setColor("#2b00ff")
    .setDescription(` <a:conay:856883094907912223> <@${message.author.id}>, Başarıyla **${argss}**<a:devrimcoins:814390419030147122> miktarda parayı bankadan çektin!`)
    return message.channel.send(embed)
}
if(Number(args[0]) > bankapara) return message.inlineReply('<a:cred:856883111210909736> **Bankanızda bu kadar para bulunmuyor!**')
}
}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["paraçek","para-çek","PARAÇEK","PARA-ÇEK"],
  permLevel: 0
};
exports.help = {
  name: 'paraçek',
  description: '',
  usage: 'alkış'
};