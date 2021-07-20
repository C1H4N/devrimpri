const Discord = require("discord.js"),
client = new Discord.Client();
const db = require('quick.db')

const Spectrum = new Set();
module.exports.run = async (client, message, args) => {
   if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }
let user;

  if (message.mentions.users.first()) {
      user = message.mentions.users.first();
    } else {
        user = message.author;
    }
 let bank = await db.fetch(`bank_${user.id}`);
if(bank == bank) {var bankvar = bank}
    if(bank == undefined) {var bankvar = "0"}
let i = db.fetch(`para_${user.id}`)
let doplam = i + bank

  
  const a = new Discord.MessageEmbed()
  .setColor('#2b00ff')
   .setThumbnail("https://cdn.discordapp.com/emojis/814390419030147122.gif?v=1")
  .setAuthor(user.username, user.avatarURL() )
  .addField(`${user.username} Profili`, `\n<a:devrimcoins:814390419030147122>**Para:** ${db.fetch(`para_${user.id}`) ? db.fetch(`para_${user.id}`) : '0'}
\n:bank: **Bankadaki para:** ${bankvar}
\n<a:para:842060081951408128> **Toplam para:** ${doplam}
\n<a:exit:802813769751330837>**Para gönderme:** ${db.fetch(`paragonderme_${user.id}`) ? db.fetch(`paragonderme_${user.id}`) : '0'}
\n<a:joined:802814683991900240>**Para alma:** ${db.fetch(`paraalma_${user.id}`) ? db.fetch(`paraalma_${user.id}`) : '0'}`)
 .setFooter("Not: Bankadaki parayı oyunlar veya market için kullanamazsınız. Harcamak için bankadan paranızı çekmelisiniz.")
 
  message.channel.send(a)
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["BANKA"],
  permLevel: 0
};
exports.help = {
  name: 'banka',
  description: '',
  usage: 'alkış'
};