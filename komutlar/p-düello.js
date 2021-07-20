const Discord = require('discord.js');
const { stripIndents } = require('common-tags');
const Spectrum = new Set();
const bt = require('best-tools');
const db = require("quick.db");
const { randomRange, verify } = require('../util/Util.js');
exports.run = async (client, message, args) => {
  if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    }
  
  
  this.fighting = new Set();
let opponent = message.mentions.users.first()
let rakipdb = await db.fetch(`para_${opponent.id}`)
     let moneydb = await db.fetch(`para_${message.author.id}`)

let money = parseInt(args[1])
const yalasus4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription('<a:cred:856883111210909736> **Sahip olduğun paradan daha fazlası ile oynayamazsın!**')
const yalassus4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription(`<a:cred:856883111210909736> **Rakibinin** **${money}** **kadar parası yok!**`)

const yalfasus4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription("<a:cred:856883111210909736> **Oynamak istediğin kişiyi etiketlemelisin!**")

const ayalasus4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription("<a:cred:856883111210909736> **Kaç para ile oynamak istiyorsunuz yazmadınız.**\n<a:conay:856883094907912223> **Doğru kullanım:** `.düello @kullanıcı <para>`")
const ayaslasus4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription('<a:cred:856883111210909736> **Botlar ile oynayamazsın!**')
const ayalasfus4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription('<a:cred:856883111210909736> **Kendin ile düello Yapamazsın!**')
const ayaldasfus4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription(`${opponent}, **${money}**<a:devrimcoins:814390419030147122> değerinde düello isteği geldi. Düello'yu kabul ediyor musun?\n\n\`evet\` veya \`hayır\` olarak cevap verebilirsin.`)
const ayalasffus4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription(`<a:cred:856883111210909736> **Düello kabul edilmedi...**`)




if (this.fighting.has(message.channel.id)) return message.inlineReply('<a:cred:856883111210909736> **Kanal başına sadece bir düello meydana gelebilir!**').then(message => message.delete({ timeout: 5000 }));
if (money > moneydb) return message.inlineReply(yalasus4)
if (money > rakipdb) return message.inlineReply(yalassus4)
	if (!opponent) return message.inlineReply(yalfasus4)
  if (!money) return message.inlineReply(ayalasus4)
  if (opponent.bot) return message.inlineReply(ayaslasus4).then(message => message.delete({ timeout: 5000 }));
  if (opponent.id === message.author.id) return message.inlineReply(ayalasfus4).then(message => message.delete({ timeout: 5000 }));
		
		this.fighting.add(message.channel.id);
		try {
			if (!opponent.bot) {
                await message.channel.send(ayaldasfus4);
				const verification = await verify(message.channel, opponent);
				if (!verification) {
					this.fighting.delete(message.channel.id);
					return message.inlineReply(ayalasffus4);
				}
			}
			let userHP = 300;
			let oppoHP = 300;
			let userTurn = false;
			let guard = false;

			const reset = (changeGuard = true) => {
				userTurn = !userTurn;
				if (changeGuard && guard) guard = false;
			};
			const dealDamage = damage => {
				if (userTurn) oppoHP -= damage;
				else userHP -= damage;
			};
			const forfeit = () => {
				if (userTurn) userHP = 0;
				else oppoHP = 0;
			};
			while (userHP > 0 && oppoHP > 0) { // eslint-disable-line no-unmodified-loop-condition
				const user = userTurn ? message.author : opponent;
				let choice;
const ayalasfefus4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription(stripIndents`<:soru:813807873439301662> ${user}, ne yapmak istersin?\n\n\`saldır\`, \`savun\`, \`ultra güç\` veya \`ayrıl\`\n\n**${message.author.username}**: ${userHP} <a:speed:695605126345523213>\n**${opponent.username}**: ${oppoHP} <a:speed:695605126345523213>`)
				if (!opponent.bot || (opponent.bot && userTurn)) {
					await message.channel.send(ayalasfefus4);
					const filter = res =>
						res.author.id === user.id && ['saldır', 'savun', 'ultra güç', 'ayrıl'].includes(res.content.toLowerCase());
					const turn = await message.channel.awaitMessages(filter, {
						max: 1,
						time: 30000
					});
const ayalassffus4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription(`<a:cred:856883111210909736> **Üzgünüm ama, süre doldu!**`)
					if (!turn.size) {
						await message.channel.send(ayalassffus4);
						reset();
						continue;
					}
					choice = turn.first().content.toLowerCase();
				} else {
					const choices = ['saldır', 'savun', 'ultra güç'];
					choice = choices[Math.floor(Math.random() * choices.length)];
				}

				if (choice === 'saldır') {
					const damage = Math.floor(Math.random() * (guard ? 10 : 100)) + 1;
const ayalasdsffus4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription(`<a:conay:856883094907912223> ${user}, **${damage}** hasar verdi!`)
					await message.channel.send(ayalasdsffus4);
					dealDamage(damage);
					reset();
				} else if (choice === 'savun') {
const ayalasfdfus4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription(`<a:conay:856883094907912223> ${user}, kendisini kalkan ile **savundu!**`)

					await message.channel.send(ayalasfdfus4);
					guard = true;
					reset(false);
				} else if (choice === 'ultra güç') {
					const miss = Math.floor(Math.random() * 4);
					if (!miss) {
						const damage = randomRange(100, guard ? 150 : 300);
const ayalasfdfdus4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription(`<a:conay:856883094907912223> ${user}, Woow ultra güç ile **${damage}** hasar vurdun!`)


						await message.channel.send(ayalasfdfdus4);
						dealDamage(damage);
					} else {
const ayaladsfdfdus4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription(`<a:cred:856883111210909736> ${user}, **Maalesef ultra güç kullanamadın!**`)
						await message.channel.send(ayaladsfdfdus4);
					}
					reset();
				} else if (choice === 'ayrıl') {
const ayalassffdufs4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription(`${user}, **düellodan ayrıldı ve kaybetti!**`)
					await message.channel.send(ayalassffdufs4);
					forfeit();
					break;
				}  else {
const ayalassffddufs4 = new Discord.MessageEmbed()
.setColor("#2b00ff")
.setDescription('<a:cred:856883111210909736> **Ne yapmak istediğini anlamadım.**')
					await message.channel.send(ayalassffddufs4);
				}
			}
			this.fighting.delete(message.channel.id);
            const winner = userHP > oppoHP ? message.author : opponent;
            const badloser = oppoHP > userHP ? message.author : opponent;
money = parseInt(money * 1)
db.add(`para_${winner.id}`, money)
db.add(`para_${badloser.id}`, -money)
const embed = new Discord.MessageEmbed()
.setColor("#2b00ff")
    .setDescription(`<a:kral:699128334776533023> Tebrikler, **${winner}** kazandı!\n\n<a:conay:856883094907912223>**${winner}**, hesabına **${money}**<a:devrimcoins:814390419030147122> eklendi!\n<a:cred:856883111210909736> **${badloser}**, hesabından **${money}**<a:devrimcoins:814390419030147122> eksildi! \n\n**${message.author.username}**: ${userHP} <a:speed:695605126345523213>\n**${opponent.username}**: ${oppoHP} <a:speed:695605126345523213>`)
    return message.channel.send(embed)
		

		} catch (err) {
			this.fighting.delete(message.channel.id);
			throw err;
		}
  }
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ['1vs1', '1v1', 'savaş','düello',"1VS1","1V1","DÜELLO","DUELLO","duello"],
  permLevel: `Yetki gerekmiyor.`
};
exports.help = {
  name: 'duello',
  category: "eğlence",
  description: 'İstediğiniz bir kişi ile düello atarsınız!',
  usage: 'duello <@kullanıcı>'
};
