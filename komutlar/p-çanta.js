const discord = require("discord.js"),
client = new discord.Client();
const db = require('quick.db')
exports.run = async(client, message, args) => {
    let user;

  if (message.mentions.users.first()) {
      user = message.mentions.users.first();
    } else {
        user = message.author;
    }
    let olta = db.fetch(`olta_${user.id}`)
    if(olta == olta) {var oltavar = olta}
    if(olta == undefined) {var oltavar = "0"}
let padlock = db.fetch(`padlock_${user.id}`)
    if(padlock == padlock) {var padlockvar = padlock}
    if(padlock == undefined) {var padlockvar = "0"}
let devrimcoin = db.fetch(`devrimcoin_${user.id}`)
    if(devrimcoin == devrimcoin) {var devrimcoinvar = devrimcoin}
    if(devrimcoin == undefined) {var devrimcoinvar = "0"}
let araba = db.fetch(`araba_${user.id}`)
    if(araba == araba) {var arabavar = araba}
    if(araba == undefined) {var arabavar = "0"}
let etherium = db.fetch(`etherium_${user.id}`)
    if(etherium == etherium) {var etheriumvar = etherium}
    if(etherium == undefined) {var etheriumvar = "0"}
let ucak = db.fetch(`ucak_${user.id}`)
    if(ucak == ucak) {var ucakvar = ucak}
    if(ucak == undefined) {var ucakvar = "0"}
    let balta = db.fetch(`balta_${user.id}`)
    if(balta == balta) {var baltavar = balta}
    if(balta == undefined) {var baltavar = "0"}
    let silah = db.fetch(`silah_${user.id}`)
    if(silah == silah) {var silahvar = silah}
    if(silah == undefined) {var silahvar = "0"}
    let dogecoin = db.fetch(`dogecoin_${user.id}`)
    if(dogecoin == dogecoin) {var dogecoinvar = dogecoin}
    if(dogecoin == undefined) {var dogecoinvar = "0"}
    let ev = db.fetch(`ev_${user.id}`)
    if(ev == ev) {var evvar = ev}
    if(ev == undefined) {var evvar = "0"}
let bitcoin = db.fetch(`bitcoin_${user.id}`)
    if(bitcoin == bitcoin) {var bitcoinvar = bitcoin}
    if(bitcoin == undefined) {var bitcoinvar = "0"}
    const member = message.guild.member(user);
let embed = new discord.MessageEmbed()
.setColor("#2b00ff")
.setTitle(`${user.username}'ın çantası`)
.addField(`:fishing_pole_and_fish: **Olta**`,`Balık tutarak para kazanabilirsiniz.\n Sendeki: **${oltavar}**`)
.addField(`:axe: **Balta**`, `Ağaç vb. keserek para kazanabilirsiniz.\n Sendeki: **${baltavar}**`)
.addField(`:gun: **Silah**`, `Avlanarak para kazanabilirsiniz.\n Sendeki: **${silahvar}**`)
.addField(`<:DevrimDoge:863734797657833492> **Dogecoin**`, `Satıldığında 0-20.000 arası para verir.\n Sendeki: **${dogecoinvar}**`)
.addField(`<:DevrimEther:863735673781092362> **Etherium**`, `Satıldığında 0-30.000 arası para verir.\n Sendeki: **${etheriumvar}**`)
.addField(`<:DevrimBtc:863735350769877024> **Bitcoin**`, `Satıldığında 0-15.000.000 arası para verir.\n Sendeki: **${bitcoinvar}**`)
.addField(`<:Devrim:864061664817840148> **DevrimCoin**`, `Satıldığında 0-25.000.000 arası para verir.\n Sendeki: **${devrimcoinvar}**`)
.addField(`:homes: **Ev**`, `Eve sahip olursunuz.\n Sendeki: **${evvar}**`)
.addField(`:airplane: **Uçak**`, `Uçağa sahip olursunuz.\n Sendeki: **${ucakvar}**`)
.addField(`:red_car: **Araba**`, `Arabaya sahip olursunuz.\n Sendeki: **${arabavar}**`)
.addField(`<:Kilit:853278883050553375> **Kilit**`, `Sizi hırsızlıktan 1 kereliğine korur.\n Sendeki: **${padlockvar}**`)



return message.channel.send(embed)
}


exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["ÇANTA"],
  permLevel: 0
};
exports.help = {
  name: 'çanta',
  description: '',
  usage: 'alkış'
};