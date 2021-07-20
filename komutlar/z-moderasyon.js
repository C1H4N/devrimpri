const Discord = require("discord.js");
const db = require("quick.db");
const ayarlar = require('../ayarlar.json');


exports.run = async (client, message, args) => {

let prefix = await require('quick.db').fetch(`prefix.${message.guild.id}`) || ayarlar.prefix
const mod = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setTitle("<a:ytik:699127634780749874> Moderasyon Komutları <a:ytik:699127634780749874>")
 .setTimestamp()

.setDescription(`**${prefix}ban** » Etiketlediğiniz kişiyi sunucudan yasaklarsınız.\n**${prefix}bansay** » Sunucudaki yasaklanmış üye sayısını gösterir.\n**${prefix}ban-sorgu** » ID girerek kişinin yasaklanmış olup olmadığına bakabilirsiniz.\n**${prefix}caps-engel** » Büyük harf yazma engeli ayarlarsınız.\n**${prefix}emoji-çal** » Başka sunuculardaki emojileri kendi sunucunuza ekleyebilirsiniz.\n**${prefix}forceban** » Sunucuda olan/olmayan kişileri ID ile banlamanızı sağlar.\n**${prefix}giriş-çıkış-ayarla** » Ayarladığınız kanala resimli şekilde gelen gidenleri atar.\n**${prefix}kanal-açıklama** » Bulunduğunuz kanalın açıklamasını değiştirirsiniz.\n**${prefix}kick** » Etiketlediğiniz kişiyi sunucudan atarsınız.\n**${prefix}küfür** » Belirtilen kanalda küfürü açar yada kapatırsınız.\n**${prefix}link-engel** » Sunucuda linkleri yasaklamayı ayarlarsınız.\n**${prefix}modlog** » Sunucuda olup bitenlerin belirlenen kanala yazılmasını sağlar.\n**${prefix}otorol** » Sunucuya katılanlara otomatik rol belirleyebilirsiniz.\n**${prefix}ototag-ayarla** » Sunucuya katılanlara otomatik tag verdirebilirsiniz.\n**${prefix}oylama** » Oylama Yaparsınız.\n**${prefix}rol-al** » Kullanıcıdan rol alabilirsiniz.\n**${prefix}rol-ver** » Kullanıcıya rol verebilirsiniz.\n**${prefix}sa-as** » Selam verenleri cevaplar.\n**${prefix}sayaç** » Sunucunuza sayaç ekleyebilirsiniz.\n**${prefix}sunucu-tanıt** » Sunucunuzu destek sunucumuzda tanıtırsınız.\n**${prefix}sil** » Yazdığınız miktarda mesajı siler.\n**${prefix}unban** » Belirttiğiniz ID'nin sunucudaki yasağını kaldırır.\n**${prefix}uyar** » Belirttiğiniz kullanıcıya uyarı eklersiniz.\n**${prefix}uyarılar** » Belirttiğiniz kullanıcının uyarılarına bakabilirsiniz.\n**${prefix}uyarıları-temizle** » Belirttiğiniz kullanıcının uyarılarını siler.\n**${prefix}yavaş-mod** » Belirtilen kanalda yazma süresi ayarlar.\n**${prefix}yapay-zeka** » Yapay Zekayı ayarlayabilirsiniz.\n**${prefix}yazıyor** » Botu kanala yazıyor gösterebilirsiniz.`)
message.channel.send(mod)
}


exports.conf = {
  enabled: true,  
  aliases: ['yetkili',"moderasyon","YETKİLİ","moderation","MODERATİON"],
  guildOnly: false,
  permLevel: 0
};

 exports.help = {
  name: 'MODERASYON',
  description: 'Zar Atın',
  usage: ''
};