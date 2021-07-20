const Discord = require("discord.js"),
client = new Discord.Client();
const Spectrum = new Set();
const db = require('quick.db')
const cevaplar = [
	"**KAZANDIN**",
  
	"**ÜZGÜNÜM**"
];

var anasonuc = Math.floor(Math.random() * 101)
module.exports.run = async (client, message, args) => {
   if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }
let i = db.fetch(`para_${message.author.id}`)

function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min)) + min;
} 
 let kasa = args[0] 
const embedddadadd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription('<a:cred:856883111210909736> **Yeterli paraya sahip değilsin!**')
const embedddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription('<a:cred:856883111210909736> **Yanlış kullanım!**\n<a:conay:856883094907912223> **Doğru kullanım:** `.kasa-aç bronz/gümüş/altın/elmas/platin/zümrüt/wumpus/süper`')
 if(!kasa) return message.inlineReply(embedddd)


  if(args[0] === 'gümüş') {
    if(i < 10) return message.inlineReply(embedddadadd)
    let gümüşpara = getRandomInt(1, 30)
    
    db.add(`para_${message.author.id}`, -10)
    db.add(`para_${message.author.id}`, gümüşpara)
    message.inlineReply(`<a:conay:856883094907912223> <@${message.author.id}> **10**<a:devrimcoins:814390419030147122> harcadın ve kasadan **${gümüşpara}**<a:devrimcoins:814390419030147122> çıktı!`) 
  }
  
  if(args[0] === 'altın') {
  if(i < 20) return message.inlineReply(embedddadadd)
    let altınpara = getRandomInt(1, 50)
    
  db.add(`para_${message.author.id}`, -20)
  db.add(`para_${message.author.id}`, altınpara)
  message.inlineReply(`<a:conay:856883094907912223> <@${message.author.id}> **20**<a:devrimcoins:814390419030147122> harcadın ve kasadan **${altınpara}**<a:devrimcoins:814390419030147122> çıktı! <a:evet:699131398170214501>`) 
  }
  
  if(args[0] === 'elmas') {
    if(i < 30) return message.inlineReply(embedddadadd)
    let elmaspara = getRandomInt(1, 70)
   
    db.add(`para_${message.author.id}`, -30)
    db.add(`para_${message.author.id}`, elmaspara)
    message.inlineReply(`<a:conay:856883094907912223> <@${message.author.id}> **30**<a:devrimcoins:814390419030147122> harcadın ve kasadan **${elmaspara}**<a:devrimcoins:814390419030147122> çıktı! <a:evet:699131398170214501>`) 
  }
  
  if(args[0] === 'platin') {
    if(i < 40) return message.inlineReply(embedddadadd)
    let platinpara = getRandomInt(1, 100)
   
    db.add(`para_${message.author.id}`, -40)
    db.add(`para_${message.author.id}`, platinpara)
    message.inlineReply(`<a:conay:856883094907912223> <@${message.author.id}> **40**<a:devrimcoins:814390419030147122> harcadın ve kasadan **${platinpara}**<a:devrimcoins:814390419030147122> çıktı!`) 
  }

  
   if(args[0] === 'zümrüt') {
    if(i < 50) return message.inlineReply(embedddadadd)
    let zümrütpara = getRandomInt(1, 130)
   
    db.add(`para_${message.author.id}`, -50)
    db.add(`para_${message.author.id}`, zümrütpara)
    message.inlineReply(`<a:conay:856883094907912223> <@${message.author.id}> **50**<a:devrimcoins:814390419030147122> harcadın ve kasadan **${zümrütpara}**<a:devrimcoins:814390419030147122> çıktı!`) 
  }

    if(args[0] === 'wumpus') {
    if(i < 100) return message.inlineReply(embedddadadd)
    let wumpuspara = getRandomInt(20, 250)
   
    db.add(`para_${message.author.id}`, -100)
    db.add(`para_${message.author.id}`, wumpuspara)
    message.inlineReply(`<a:conay:856883094907912223> <@${message.author.id}> **100**<a:devrimcoins:814390419030147122> harcadın ve kasadan **${wumpuspara}**<a:devrimcoins:814390419030147122> çıktı!`) 
  }

  if(args[0] === 'süper') {
    if(i < 7500) return message.reply(embedddadadd)
    var cevap = cevaplar[Math.floor(Math.random() * cevaplar.length)];
	
	if (cevap === "**KAZANDIN**") {
		
		 const embedyazı = new Discord.MessageEmbed()
     .setDescription(`<@${message.author.id}>, **Tebrikler 5.000<a:devrimcoins:814390419030147122> kazandın!**`)
     
    
		.setColor("#2b00ff")
		
		
		message.inlineReply(embedyazı);//Əlabbas
    
    db.add(`para_${message.author.id}`, 5000)
		
	} else if (cevap === "**ÜZGÜNÜM**") {
		
		const embedtura = new Discord.MessageEmbed()
    .setDescription(`<@${message.author.id}>, **Üzgünüm 3.000<a:devrimcoins:814390419030147122> kaybettin!**`)
		.setColor("#2b00ff")
		
		
		message.inlineReply(embedtura);//Əlabbas
   
    db.add(`para_${message.author.id}`, -3000)
		
	}
   
    

  }
    

 
      
};
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["kasaaç","KASA-AÇ"],
  permLevel: 0
};
exports.help = {
  name: 'kasa-aç',
  description: '',
  usage: 'alkış'
};