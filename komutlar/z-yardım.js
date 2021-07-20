const Discord = require('discord.js');
const ayarlar = require('../ayarlar.json')
 
exports.run = function(client, message) {  


const yardım = new Discord.MessageEmbed()
.setColor('2b00ff')
.setFooter(".bildir komutu ile istek, öneri, şikayet ve hata vb her şeyi bildirebilirsiniz.")
.setTitle(`<:DevrimBG:861599497607315476> Devrim Yardım Menüsü`)
.setDescription(`**<a:fun:802836117577400351> .kullanıcı**
**»** Kullanıcı komutlarını görüntülersiniz.

**<a:ytik:699127634780749874> .yetkili**
**»** Yetkili komutlarını görüntülersiniz.

**<a:para:842060081951408128> .ekonomi**
**»** Ekonomi komutlarını görüntülersiniz.

**<a:WumpusWizard:853650931141181460> .eğlence**
**»** Eğlence komutlarını görüntülersiniz.

**<a:fun:802836117577400351> .kullanıcı**
**»** Kullanıcı komutlarını görüntülersiniz.

**<a:joined:802814683991900240> .kayıt**
**»** Kayıt komutlarını görüntülersiniz.

**<a:speed:695605126345523213> .seviye**
**»** Seviye komutlarını görüntülersiniz.

**<a:ColorLoading:853605973918613514> .bot**
**»** Bot komutlarını görüntülersiniz.

**<a:devrimnsfw:812007964826796042> .nsfw**
**»** NSFW komutlarını görüntülersiniz.
\n<a:dkitap:811924649407021066> **Bağlantılar**\n**»** [**Sunucuna Ekle**](https://discord.com/oauth2/authorize?client_id=801130479201157192&scope=bot&permissions=8)\n**»** [**Destek Sunucusu**](https://discord.gg/ogrencininsesi)

`)



message.channel.send(yardım)
  
};

exports.conf = {
  enabled: true,
  guildOnly: false, 
  aliases: ["YARDIM","HELP","help","KOMUTLAR","komutlar","yardim","YARDİM"], 
  permLevel: 0
};

exports.help = {
  name: "yardım",
  description: 'yardım kodu.',
  usage: 'yardım'
};