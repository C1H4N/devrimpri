const Discord = require("discord.js");
const db = require("quick.db");
const ayarlar = require('../ayarlar.json');


exports.run = async (client, message, args) => {

let prefix = await db.fetch(`prefix.${message.guild.id}`) || ayarlar.prefix 
const kullanıcı = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setTitle("<a:fun:802836117577400351> Kullanıcı Komutları <a:fun:802836117577400351>")
.setTimestamp()

.setDescription(`**${prefix}avatar** » Profil resminizi görüntülersiniz.\n**${prefix}afk** » AFK moduna geçebilirsiniz.\n**${prefix}deprem** » Türkiye'de olan son 10 depremi görürsünüz.\n**${prefix}havadurumu** » Bir yerin hava durumunu görürsünüz.\n**${prefix}id** » Birisinin id'sine Bakarsın.\n**${prefix}invites** » Belirttiğiniz kişinin davet bilgisine bakarsınız.\n**${prefix}kanal-id** » Belirttiğiniz kanalın ID sini verir.\n**${prefix}korona** » Belirttiğiniz yerin güncel korona istatistiklerine bakabilirsiniz.\n**${prefix}playstore** » Play Storeden herhangi bir uygulamanın bilgisini alabilirsin.\n**${prefix}profil** » Profilininizi görüntülersiniz.\n**${prefix}roller** » Sunucudaki rolleri listeler.\n**${prefix}rozet-bilgi** » Belirttiğiniz kullanıcının rozet bilgisini verir.\n**${prefix}sahip** » Sunucunun sahibini gösterir.\n**${prefix}say** » Sunucu istatistiklerini gösterir.\n**${prefix}steam** » Yazdığınız oyunun Steamdeki tüm bilgilerini gösterir.\n**${prefix}sunucuresmi** » Sunucunun resmini atar.\n**${prefix}sunucubilgi** » Sunucu hakkında bilgi verir.\n**${prefix}şifre** » Belirttiğiniz uzunlukta şifre oluşturur.\n**${prefix}üye-durumları** » Sunucudaki üyelerin kaç tanesi hangi durumda bakabilirsiniz.\n**${prefix}yılbaşı** » Yılbaşına ne kadar kaldığına bakabilirsiniz.\n**${prefix}yetkilerim** » Sunucudaki yetkilerini görüntülersiniz.`)

message.channel.send(kullanıcı)
}
exports.conf = {
  enabled: true,  
  aliases: ['kullanıcı',"KULLANICI"],
  guildOnly: false,
  permLevel: 0
};

 exports.help = {
  name: 'kullanici',
  description: 'Zar Atın',
  usage: ''
};