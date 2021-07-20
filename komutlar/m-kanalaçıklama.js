const Discord = require('discord.js');
const Spectrum = new Set();
exports.run = (bot, message) => {
if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 
  var args = message.content.split(' ').slice(1).join(' ');
  if (!message.member.hasPermission("MANAGE_CHANNELS")) return message.reply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Kanalları Yönet\` **yetkisine sahip olmalısın!`);
  const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription("<a:cred:856883111210909736> **Kanalın açıklamasına ne yazacağımı belirtmeyi unuttun!**\n\n<a:conay:856883094907912223> **Doğru kullanım:** `.kanal-açıklama <açıklamanız>`")
  if (!args) return message.inlineReply(embedd)
const embeddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> Bu kanalın yeni konusu **${args}** olarak ayarlandı!`)
  message.channel.setTopic(`${args}`)

  .then(newChannel => message.channel.send(embeddd))
  .catch(console.error);
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["kanal-açıklama","KANAL-AÇIKLAMA","KANALAÇIKLAMA"],
  permLevel: 3
};

exports.help = {
  name: 'kanalaçıklama',
  description: '**Bulunduğunuz** kanalın konusunu/açıklamasını değiştirir. ',
  usage: 'kanalkonusudeğiş yeni kanal ismi'
};