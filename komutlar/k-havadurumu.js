const Discord = require("discord.js");
const weather = require("weather-js");
const Spectrum = new Set();
exports.run = (client, message, args) => {
if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }
  weather.find({ search: args.join(" "), degreeType: "C" }, function(
    err,
    result
  ) {
    if (err) message.channel.send(err);
    if (result === undefined || result.length === 0) {
      message.channel.send(
        new Discord.MessageEmbed()
          .setDescription("<a:cred:856883111210909736> **Bir yer girmeyi unuttun!**")
          .setColor("2b00ff")
      );
      return;
    }
    var current = result[0].current;
    var tahminler = result[0].forecast;
    var location = result[0].location;
    const embed = new Discord.MessageEmbed()
      .setDescription(`**${current.skytext}**`)
      .setTitle(current.skytext
      .replace(`Sunny`, `Güneşli`)
      .replace(`Partly`, `Kısmen`)
      .replace(`Mostly`, `Çoğunlukla`)
      .replace(`Rain`, `Yağmurlu`)
      .replace(`Light`, `Hafif`)
      .replace(`Cloudy`, `Bulutlu`)
      .replace(`Clear`, `Açık`))
      .setAuthor(`${current.observationpoint} için hava durumu`)
      .setThumbnail(current.imageUrl)
      .setColor("2b00ff")
      .addField("Zaman Dilimi", `UTC${location.timezone}`, true)
      .addField("Derece Türü", location.degreetype, true)
      .addField("Sıcaklık", `${current.temperature} Derece`, true)
      .addField("Hava", `${current.feelslike}`, true)
      .addField("Rüzgar", current.winddisplay
      .replace(`West`, `Batı`)
      .replace(`North`, `Kuzey`)
      .replace(`East`, `Doğu`)
      .replace(`South`, `Güney`)
      .replace(`west`, `Batı`)
      .replace(`north`, `Kuzey`)
      .replace(`east`, `Doğu`)
      .replace(`south`, `Güney`), true)
      .addField("Nem", `${current.humidity}%`, true)
      .addField("En yüksek sıcaklık", tahminler[0].high, true)
      .addField("En düşük sıcaklık", tahminler[0].low, true)
      .addField("Nem", `${current.humidity}%`, true)
      .setTimestamp()
      .setFooter("", client.user.avatarURL());
    message.channel.send({ embed });
  });
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["hava","hava-durumu","HAVA","HAVADURUMU"],
  permLevel: 0
};

exports.help = {
  name: 'havadurumu',
  description: 'Hediye Alırsınız',
  usage: 'hediye-ver'
};