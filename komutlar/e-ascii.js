const discord = require("discord.js");
const figlet = require("figlet"); 
const Spectrum = new Set();
exports.run = async (client, message, args) => {
 if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }
const ping = new discord.MessageEmbed()
  .setDescription(`<a:cred:856883111210909736> **Ascii art ile yazmam için bir metin girmeyi unuttunuz!**\n\n<a:conay:856883094907912223> **Doğru kullanım:**\`.ascii Cihan\``)
  .setColor('#2b00ff')
 let text = args.join(" ");
   if(!text) {
return message.channel.send(ping)
}
const yara = new discord.MessageEmbed()
  .setDescription(`<a:cred:856883111210909736> **Güzel gözükmeyeceği için lütfen 10 karakter veya daha kısa bir metin girin.**`)
  .setColor('#2b00ff')
   let maxlen = 10
if(text.length > 10) {
return message.channel.send(yara)
}
 // AGAIN, MAKE SURE TO INSTALL FIGLET PACKAGE!  
figlet(text, function(err, data) {
message.channel.send(data, {
code: 'AsciiArt' 
});
})
}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["ASCİİ"],
  permLevel: 0
};

exports.help = {
  name: 'ascii',
  description: 'Hediye Alırsınız',
  usage: 'hediye-ver'
};