const Discord = require("discord.js");

exports.run = function(client, message, args) {
  if(message.author.id !== "414067445582528513") return message.inlineReply("<a:cred:856883111210909736> **Yalnızca Bot Sahibi Kullanabilir!** ");
  const ping = new Discord.MessageEmbed()
  .setTitle(`Devrim Support Rules`)
.setDescription(`<a:onn:695179974663078009> **Tehdit edici, küfürlü, müstehcen, kaba, nefret dolu** ya da **aşırı sayıda istenmeyen mesajlar** göndermek veya sesli odalarda konuşmak; **din, dil, ırk ayrımına** yönelik iletiler göndermek ve materyaller kullanmak kesinlikle yasaktır.
<a:onn:695179974663078009> Yazı kanallarında veya sesli odalarda kişi veya firmaların, üyelerin ve yöneticilerin **onurlarını zedeleyecek hakaret, küfür vs. içeren mesajları** yazmak kesinlikle yasaktır.
<a:onn:695179974663078009> Discord'daki bir kullanıcıyı bir konuda bilgisi olmadığı veya az bilgisi olduğu için ya da bir konuda hatalı bilgi verdiği için suçlayıp **hakaret edemezsiniz.** Böyle durumlarda lütfen olaya kibarca yaklaşın. 
<a:onn:695179974663078009> Yazı kanallarında **gereksiz mesajlar** yazıp sunucuda gereksiz bir karmaşa yaratanlar önce uyarılıp ardından gerek görülürse sunucudan uzaklaştırılacaktır.
<a:onn:695179974663078009> Discord'da **dil, din, ırk ve siyaset** hakkında tartışma yapmak kesinlikle yasaktır, sunucuyu siyasi propaganda için kullananların hesapları yasaklanır.
<a:onn:695179974663078009> Mesaj yazarken **büyük harf** kullanmak bağırmak anlamına geleceği için kesinlikle büyük harf kullanarak yazı yazmayınız.
<a:onn:695179974663078009> Discord sohbet merkezi olduğu için gereksiz **kişisel tartışmalara ve atışmalara** girmek yasaktır.
<a:onn:695179974663078009> Başkasına ait **kişisel bilgiler** yayınlamak yasaktır.
<a:onn:695179974663078009> Yetkililer her yazılan mesajı kontrol edemeyebilirler. Yöneticilerden önce **uygunsuz bir mesajla karşılaştığınızda** lütfen sorumlu yöneticilere bildiriniz.
<a:onn:695179974663078009> Kanalları **kullanım amacı dışında** kullanmamalısınız.
<a:onn:695179974663078009> Çekiliş, kanal, yayıncı ve sunucu **reklamı yapmak** yasaktır.
<a:onn:695179974663078009> **İllegal** sayılacak işler yasaktır.
<a:onn:695179974663078009> Üyeleri **trollemek, kandırmak, dalga geçmek** yasaktır.
<a:onn:695179974663078009> Her kural yazılı değildir, **sizde anlayış gösterin.**
<a:onn:695179974663078009> Uygunsuz **kullanıcı adı, profil fotoğrafı, özel durum** kullanmak yasaktır.
<a:onn:695179974663078009> Discord hizmet koşulları ve topluluk ilkelerine uyun.
     <a:idle:867035523906535464> https://discord.com/terms
     <a:idle:867035523906535464> https://discord.com/guidelines`)
  .setColor('#2b00ff')
 .setImage("https://media.discordapp.net/attachments/857299816684847144/867044996501733406/devrimrules.png")

     message.channel.send(ping)
};
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["asdfsdfghsdjfb74hdsofsd"],
  permLevel: 0
};

exports.help = {
  name: "asdfsdfghsdjfb74hdsofsd"
};