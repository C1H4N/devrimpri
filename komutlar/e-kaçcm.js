const Discord = require("discord.js");
const client = new Discord.Client();
const Spectrum = new Set();
exports.run = (client, message) => {
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 



    var meyrnn = [

      "**Senin malafatın 18cm** <a:unlem:695166283746115606> ",
      "**Senin malafatın 11cm** <a:unlem:695166283746115606>",
      "**Senin malafatın 32cm** <a:kral:699128334776533023>",
      "**Senin malafatın 35cm** <a:unlem:695166283746115606>",
      "**Senin malafatın 8cm** <a:cigara:699262396878946426>",
      "**Senin malafatın 65cm** <a:kral:699128334776533023>",
      "**Senin malafatın 5cm** <a:cigara:699262396878946426>",
      "**Senin malafatın 31cm** <a:kral:699128334776533023>",
      "**Senin malafatın 14cm** <a:unlem:695166283746115606>",
      "**Senin malafatın 1cm** <a:cigara:699262396878946426>",
      "**Senin malafatın 341557879046cm** <a:kral:699128334776533023>",
      "**Senin malafatın nerde ben bulamadım bence yok** <a:cigara:699262396878946426>",
      "**Senin malafatın 0.00000000001cm :(((** <a:cigara:699262396878946426>"



    ];

    var meyrnn= meyrnn[Math.floor(Math.random() * meyrnn.length)];

    message.channel.send(`${meyrnn}`);
  
  };
;

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["kaçcm", "cmkaç", "kaçcm", "cm-kaç","KAÇCM","KAÇ-CM","malafat"],
  permLevel: 0
};

exports.help = {
  name: "kaç-cm",
  description: "Malafatını Söyler.",
  usage: "kaçcm"
};