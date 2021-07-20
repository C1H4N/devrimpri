const Discord = require('discord.js')
const db =  require('quick.db')

exports.run = async(client, message, args) => {
let user = message.author;
 let member = await db.fetch(`para_${user.id}`)

  if (args[0] == 'all') {
    let money = await db.fetch(`para_${user.id}`)

    let embedbank = new Discord.MessageEmbed()
    .setColor('#2b00ff')
    .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **Yatıracak hiç paranız yok!**`)

    if(money === 0 || money === null) return message.inlineReply(embedbank)

    await db.add(`bank_${user.id}`, money)
    await db.subtract(`para_${user.id}`, money)
    let embed5 = new Discord.MessageEmbed()
  .setColor("#2b00ff")
  .setDescription(`<a:conay:856883094907912223> <@${message.author.id}>, **Başarıyla tüm paranı bankana yatırdın!**`);
  message.inlineReply(embed5)
  
  } else {

  let embed2 = new Discord.MessageEmbed()
  .setColor("#2b00ff")
  .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **Yatırılacak tutarı belirtmeyi unuttun!**`);
  
  if (!args[0]) {
      return message.channel.send(embed2)
      .catch(err => console.log(err))
  }
  let embed3 = new Discord.MessageEmbed()
  .setColor("#2b00ff")
  .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>, **Negatif miktarda para yatıramazsınız!**`);

  if (message.content.includes('-')) { 
      return message.channel.send(embed3)
  }
  let embed4 = new Discord.MessageEmbed()
  .setColor("#2b00ff")
  .setDescription(`<a:cred:856883111210909736> <@${message.author.id}>,**Sahip olduğun paradan daha fazlasını bankaya yatıramazsınız!**`);

  if (member < args[0]) {
      return message.channel.send(embed4)
  }

  let embed5 = new Discord.MessageEmbed()
  .setColor("#2b00ff")
  .setDescription(`<a:conay:856883094907912223> <@${message.author.id}>, Başarıyla **${parseInt(args[0])}**<a:devrimcoins:814390419030147122> miktarda para bankaya yatırdın!`);

  await db.subtract(`para_${user.id}`, parseInt(args[0]));
  await db.add(`bank_${user.id}`, parseInt(args[0]));
  

  message.inlineReply(embed5);
  
  
		}
	}

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["DEPOZİTO","yatır","YATIR"],
  permLevel: 0
};
exports.help = {
  name: 'depozito',
  description: '',
  usage: 'alkış'
};