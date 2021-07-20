const Discord = require("discord.js"),
client = new Discord.Client();
const Spectrum = new Set();

module.exports.run = async (client, message, args) => {
   if (Spectrum.has(message.author.id)) {
           return message.channel.send("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }

  const a = new Discord.MessageEmbed()
  .setTitle('<:devrimlucky:813837975418830929> KASALAR <:devrimlucky:813837975418830929>')
  .setDescription(`<a:ystar:697883485397975080>Gümüş kasa: 10<a:devrimcoins:814390419030147122> » 1 coin ve 30 coin arası çıkar.
\n<a:star:814404636583788554>Altın kasa: 20<a:devrimcoins:814390419030147122> » 1 coin ve 50 coin arası çıkar.
\n<a:starr:695166292549697536>Elmas kasa: 30<a:devrimcoins:814390419030147122> » 1 coin ve 70 coin arası çıkar.
\n<a:mstar:697883464401420438>Platin kasa: 40<a:devrimcoins:814390419030147122> » 1 coin ve 100 coin arası çıkar.
\n<a:devrimlogo:804385665424293908>Zümrüt kasa: 50<a:devrimcoins:814390419030147122> » 1 coin ve 130 coin arası çıkar.
\n<a:roketciwumpus:813835842933489706>Wumpus kasa: 100<a:devrimcoins:814390419030147122> » 20 coin ve 250 coin arası çıkar.
\n<a:devrimnsfw:812007964826796042>Süper kasa: 7500<a:devrimcoins:814390419030147122> » 3.000 kaybedersiniz yada 5.000 kazanırsınız.


`)
  .setColor('#2b00ff')
  message.channel.send(a)
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["KASALAR","KASA","CASE","kasa"],
  permLevel: 0
};
exports.help = {
  name: 'kasalar',
  description: '',
  usage: 'alkış'
};