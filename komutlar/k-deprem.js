const Discord = require("discord.js");
const fetch = require("node-fetch");

exports.run = async (client, message, args, db) => {
   await fetch(
    `https://api.orhanaydogdu.com.tr/deprem/live.php?limit=10`
  )
    .then(res => res.json())
    .then(json => {
      let cikti = json.result;
      var efe = "";
      const embed = new Discord.MessageEmbed()
        .setTitle("Türkiye'deki Son 10 Deprem")
        .setColor("#2b00ff")
.setFooter("Veriler KANDİLLİ RASATHANESİ VE DEPREM ARAŞTIRMA ENSTİTÜSÜ'ten alınmaktadır.")
        
      for (const ayn of cikti) {
        embed.addField(
          `${ayn.lokasyon}`,
          ` **<a:conay:856883094907912223>Zaman:** ${ayn.date}\n<a:conay:856883094907912223>**Büyüklük:** ${ayn.mag}\n`
        );
      }

      message.channel.send(embed);
    });
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["depremler", "deprem-bilgi","deprem","DEPREM","DEPREMLER"],
  permLevel: 0,
  kategori: "bilgi"
};

exports.help = {
  name: "deprembilgi",
  description: "Gün içerisinde olan son 10 depremleri gösterir.",
  usage: "deprembilgi"
};