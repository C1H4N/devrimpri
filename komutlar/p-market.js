const discord = require("discord.js"),
client = new discord.Client();
const db = require('quick.db')

exports.run = async(client, message , args) => {
let engin = new discord.MessageEmbed()
.setColor("#2b00ff")
.setTitle('Market')
.setDescription("`.satın-al <eşya>`\n\n<a:Bell:853663303456915496> **Etkileşimli Eşyalar:**\nEtkileşimli eşyalar **.kullan** ile çeşitli şekilde para kazandırır.\n\n:axe: `balta`- 8.000<a:devrimcoins:814390419030147122>\n🎣 `olta`- 8.000<a:devrimcoins:814390419030147122>\n🔫 `silah`- 10.000<a:devrimcoins:814390419030147122>\n\n<a:MoneyFire:853621796242194443> **Şans Eşyaları**\nŞans eşyalarını **.sat** ile sattığınızda rastgele para kazandırır.\n\n<:DevrimDoge:863734797657833492> `dogecoin`- 15.000<a:devrimcoins:814390419030147122>\n<:DevrimEther:863735673781092362> `etherium`- 25.000<a:devrimcoins:814390419030147122>\n<:DevrimBtc:863735350769877024> `bitcoin`- 10.000.000<a:devrimcoins:814390419030147122>\n<:Devrim:864061664817840148> `devrimcoin`- 15.000.000<a:devrimcoins:814390419030147122>\n\n<a:PikaCool:853575793460641821> **Gösteriş Eşyaları**\nGösteriş eşyaları hava atmak için satın alabileceğiniz eşyalardır.\n\n:homes: `ev`- 100.000<a:devrimcoins:814390419030147122>\n:airplane: `uçak`- 1.000.000<a:devrimcoins:814390419030147122>\n:red_car: `araba`- 200.000<a:devrimcoins:814390419030147122>\n\n<a:ytik:699127634780749874> **Güvenlik Eşyaları**\nGüvenlik eşyaları paranızı çaldırmaktan korumaya yarar.\n\n<:Kilit:853278883050553375> `kilit`- 50.000<a:devrimcoins:814390419030147122>")
message.channel.send(engin)
}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["MARKET"],
  permLevel: 0
};
exports.help = {
  name: 'market',
  description: '',
  usage: 'alkış'
};