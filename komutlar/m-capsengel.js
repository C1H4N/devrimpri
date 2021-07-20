const Discord = require("discord.js");
const db = require("quick.db");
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
  if (message.channel.type !== "text") return;
const limit = args[0] ? args[0] : 0;
  if (!message.member.hasPermission("ADMINISTRATOR")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Yönetici\` yetkisine sahip olmalısın.`);
  
  let acod = ["ayarla", "aç", "ac"];
  let kapare = ["kapat", "sıfırla", "sifirla"];
  let acikmi = await db.fetch(`${message.guild.id}.capsengel`);
  let aredembed = new Discord.MessageEmbed()
    
    .setColor("2b00ff")
    
    ;
  if (acod.includes(args[0])) {
    if (!args[1]) {
      if (acikmi)
        return message.channel.send(
          aredembed.setDescription(
            "<a:cred:856883111210909736> CapsLock Engelleme sistemi zaten açık bulunmakta!\n<a:conay:856883094907912223> Bir mesajdaki büyük harf oranı eğer mesajın `" +
              acikmi.yuzde +
              "` sinden daha fazla ise engelenecektir.\n<a:conay:856883094907912223> Eğerki bu oranı arttırmak veya azaltmak isterseniz `.capsengel aç oran` (Oran 101 den küçük, 0 dan büyük bir sayı olmalıdır!)\n<a:conay:856883094907912223> Eğer CapsLock Engelleme sistemini kapatmak isterseniz `.capsengel sıfırla` komutunu kullanabilirsiniz."
          )
        );
      message.channel.send(
        new Discord.MessageEmbed()
          .setColor("2b00ff")
        
          
          .setDescription(
            "<a:conay:856883094907912223> CapsLock Engelleme sistemi başarıyla açıldı!\n<a:conay:856883094907912223> Bir mesajdaki büyük harf oranı eğer mesajın `50%` sinden daha fazla ise engelenecektir.\n<a:conay:856883094907912223> Eğerki bu oranı arttırmak veya azaltmak isterseniz `.capsengel aç oran` (Oran 101 den küçük, 0 dan büyük bir sayı olmalıdır!)\n<a:conay:856883094907912223> Eğer CapsLock Engelleme sistemini kapatmak isterseniz `.capsengel sıfırla` komutunu kullanabilirsiniz."
          )
          
          
      );
      db.set(`${message.guild.id}.capsengel`, { yuzde: "50" });
    } else {
      if (isNaN(args[1]))
        return message.channel.send(
          aredembed.setDescription(
            "<a:cred:856883111210909736> Oran yalnızca bir **sayı** olmalıdır. (Oran 101 den küçük 0 dan büyük bir sayı olmalıdır!)"
          )
        );
      if (args[1] >= 101)
        return message.channel.send(
          aredembed.setDescription(
            "<a:cred:856883111210909736> Oran **101 den küçük**, **0 dan büyük** bir sayı olmalıdır!"
          )
        );
      if (args[1] <= 0)
        return message.channel.send(
          aredembed.setDescription(
            "<a:cred:856883111210909736> Oran **101 den küçük, 0 dan büyük** bir sayı olmalıdır!"
          )
        );
      message.channel.send(
        new Discord.MessageEmbed()
          .setColor("2b00ff")
          
          .setDescription(
            "<a:conay:856883094907912223> CapsLock Engelleme sistemi başarıyla **açıldı!**\n<a:conay:856883094907912223> Bir mesajdaki büyük harf oranı eğer mesajın `" +
              args[1] +
              "%` sinden daha fazla ise engelenecektir.\n<a:conay:856883094907912223> Eğerki bu oranı arttırmak veya azaltmak isterseniz `.capsengel aç <oran>` (Oran 101 den küçük, 0 dan büyük bir sayı olmalıdır!)\n<a:conay:856883094907912223> Eğer CapsLock Engelleme sistemini kapatmak isterseniz `.capsengel sıfırla` komutunu kullanabilirsiniz.\n<a:conay:856883094907912223> Eğer oran yazmazsanız otomatik olarak **50%** ayarlanacaktır."
          )
          
          
      );
      db.set(`${message.guild.id}.capsengel`, { yuzde: args[1] });
    }
  } else if (kapare.includes(args[0])) {
    if (!acikmi)
      return message.channel.send(
        aredembed.setDescription(
          "<a:cred:856883111210909736> CapsLock Engelleme sistemi zaten kapalı.\nEğer açmak isterseniz `.capsengel aç oran` yazabilirsiniz. (Oran 101 den küçük, 0 dan büyük bir sayı olmalıdır!)\nNot: Eğer oran yazmazsanız otomatik olarak 50% olarak ayarlanacaktır."
        )
      );
    message.channel.send(
      new Discord.MessageEmbed()
        .setColor("2b00ff")
        
        .setDescription(
          "<a:conay:856883094907912223> CapsLock Engelleme sistemi başarıyla **kapatıldı!**\n<a:conay:856883094907912223> Artık mesajlardaki büyük harfler **engellenmeyecek.**\n<a:conay:856883094907912223> Eğer tekrar açmak isterseniz `.capsengel aç <oran>` komutunu kullanabilirsiniz. (Oran 101 den küçük, 0 dan büyük bir sayı olmalıdır!)\n<a:conay:856883094907912223> Eğer oran yazmazsanız otomatik olarak **50%** ayarlanacaktır."
        )
        
        
    );
    db.delete(`${message.guild.id}.capsengel`);
  } else {
    let acikkk;
    if (acikmi)
      acikkk = `${acikmi.yuzde}% olarak Açık**\n<a:conay:856883094907912223> Eğer kapatmak isterseniz \`.capsengel sıfırla\` yazabilirsiniz.`;
    let kodare = new Discord.MessageEmbed()
      
      .setColor("#2b00ff")
      .setDescription(
        "<a:conay:856883094907912223> CapsLock Engelleme sistemi şu anda **" +
          (acikkk
            ? acikkk
            : "Kapalı**\n<a:conay:856883094907912223> Eğer açmak isterseniz `.capsengel aç` yazabilirsiniz.") +
          "."
      )
     
      ;
    message.channel.send(kodare)
  }
};
exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: [
    "caps-engelle",
    "capslockengelle",
    "capslock-engelle",
    "caps-engel",
"CAPSENGEL",
"CAPS-ENGEL",
    "CAPS",
"caps",
    "capslock"
  ],
  permLevel: 3,
  kategori: "sunucu"
};
exports.help = {
  name: "capsengel",
  description:
    "Eğer açılırsa bir mesajda belirttiğiniz %de kadar harf büyük yazılmışsa o mesaj silinir.",
  usage: "capsengel aç/sıfırla oran (Oran 101 den küçük, 0 dan büyük bir sayı olmalıdır!)"
};