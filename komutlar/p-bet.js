const discord = require("discord.js"),
client = new discord.Client();

const db = require('quick.db')
const Spectrum = new Set();
// FUNCTIONS
function isOdd(num) {
  if ((num % 2) == 0) return false;
            else if ((num % 2) == 1) return true;
}

exports.run = async(client, message) => {
if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }


  let args = message.content
      .slice(message.lenght)
      .trim()
      .split(/ +/g)
  let cmd = args.shift().toLowerCase()
if (message.content.startsWith('.bet')) {
    let colour = args[0]
    let money = parseInt(args[1])
    let moneydb = await db.fetch(`para_${message.author.id}`)

const yalaus = new discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription("<a:cred:856883111210909736> **Kaç para ile oynamak istiyorsunuz yazmadınız.**\n<a:conay:856883094907912223> **Doğru kullanım:** `.bet <renk> <para>`\n<a:conay:856883094907912223> **Yeşil** 2.3x katlar, **Siyah** 2x katlar, **Kırmızı** 1.5x katlar.")
const yalaus2 = new discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription('<a:cred:856883111210909736> **Renk belirtmeyi unuttunuz.**\n<a:conay:856883094907912223> **Renkler:** `kırmızı, yeşil, siyah`\n<a:conay:856883094907912223> **Yeşil** 2.3x katlar, **Siyah** 2x katlar, **Kırmızı** 1.5x katlar.')
const yalaus3 = new discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription("<a:cred:856883111210909736> **Sahip olduğun paradan daha fazlası ile oynayamazsın!**")



    let random = Math.floor((Math.random() * 10));

    if (!colour) return message.inlineReply(yalaus2)
    colour = colour.toLowerCase()

    if (!money) return message.inlineReply(yalaus)

    if (money > moneydb) return message.inlineReply(yalaus3)

    if (!colour == "y" || colour.includes('yeşil')) colour = 2;
    else if (!colour == "k" || colour.includes('kırmızı')) colour = 1;
    else if (!colour == "s" || colour.includes('siyah')) colour = 0;
    else return message.channel.send(yalaus2)

    if (isOdd(random) && colour == 2) { // Green bet
       money = parseInt(money * 2.3)
       db.add(`para_${message.author.id}`, money)
const yesill = new discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription(`<a:conay:856883094907912223> <@${message.author.id}>, **Yeşile** oynadın ve **${money}**<a:devrimcoins:814390419030147122> kazandın!\n\n<a:conay:856883094907912223> **Paran** \`2.3x\` **katlandı!**`)
       message.inlineReply(yesill)
    } else if (isOdd(random) && colour == 1) { // Red bet
      money = parseInt(money * 1.5)
      db.add(`para_${message.author.id}`, money)
const kırmizi = new discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription(`<a:conay:856883094907912223> <@${message.author.id}>, **Kırmızıya** oynadın ve **${money}**<a:devrimcoins:814390419030147122> kazandın!\n\n<a:conay:856883094907912223> **Paran** \`1.5x\` **katlandı!**`)
      message.inlineReply(kırmizi)
    } else if (!isOdd(random) && colour == 0) {
      money = parseInt(money * 2)
      db.add(`para_${message.author.id}`, money)
const siyak = new discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription(`<a:conay:856883094907912223> <@${message.author.id}>, **Siyaha oynadın** ve **${money}**<a:devrimcoins:814390419030147122> kazandın!\n\n<a:conay:856883094907912223> **Paran** \`2x\` **katlandı!**`)
      message.inlineReply(siyak)
    } else {
      db.subtract(`para_${message.author.id}`, money)
 const gayıp = new discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, Maalesef bahsi kazanamadın ve **${money}**<a:devrimcoins:814390419030147122> kaybettin!`)
      message.inlineReply(gayıp)
    }
  }
}

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["BET"],
  permLevel: 0
};
exports.help = {
  name: 'bet',
  description: '',
  usage: 'ablkış'
};