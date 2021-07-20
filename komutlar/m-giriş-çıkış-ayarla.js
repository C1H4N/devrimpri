const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message, args) => {
  if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> Bu Komutu Kullanabilmek İçin \`Yönetici\` Yetkisine Sahip Olmalısın!`);

  let channel = message.mentions.channels.first();
const embeddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription("<a:cred:856883111210909736> **Kanal etiketlemeyi unuttun!**\n<a:conay:856883094907912223> **Doğru kullanım:** `.giriş-çıkış-ayarla #kanal`")
  if (!channel) {
    return message.inlineReply(embeddd);
  }
  db.set(`gçkanal_${message.guild.id}`, channel.id);
 const embedd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **Resimli Giriş-Çıkış kanalı** ${channel} **olarak ayarlandı.**\n<a:conay:856883094907912223> **Kapatmak için:** \`.giriş-çıkış-kapat\` `)
  message.inlineReply(embedd);
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["gç-ayarla","girişçıkışayarla","GÇ-AYARLA","GİRİŞ-ÇIKIŞ-AYARLA"],
  permLevel: 0
};

exports.help = {
  name: 'giriş-çıkış-ayarla',
  description: 'Hacked By Error Bot',
  usage: 'hackle'
};