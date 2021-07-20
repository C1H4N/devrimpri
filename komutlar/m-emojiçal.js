const Discord = require('discord.js')
const { parse } = require("twemoji-parser");
const { MessageEmbed } = require("discord.js");
const Spectrum = new Set();
exports.run = async (client, message, args) => {
if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
       
          Spectrum.delete(message.author.id);
        }, 6000);// milisaniye cinsinden
    } 

        if (!message.member.hasPermission("MANAGE_EMOJIS")) {
          return message.channel.send(`<a:cred:856883111210909736> Bu komutu kullanabilmek için \`Emojileri Yönet\` yetkisine sahip olmalısın.`)}

        const emoji = args[0];
let name = args[1];
        const embedd = new Discord.MessageEmbed()
        .setColor('2b00ff')
              .setDescription(`<a:cred:856883111210909736> **Bir emoji girmelisin!**\n\n<a:conay:856883094907912223> **Doğru kullanım:** \`.emoji-çal :emoji: <isim>\``)
        if (!emoji) return message.channel.send(embedd);
const embedrdd = new Discord.MessageEmbed()
        .setColor('2b00ff')
.setDescription(`<a:cred:856883111210909736> **Emojinin ismini belirlemedin!**\n\n<a:conay:856883094907912223> **Doğru kullanım:** \`.emoji-çal :emoji: <isim>\``)
if (!name) return message.channel.send(embedrdd)

        let customemoji = Discord.Util.parseEmoji(emoji);

        if (customemoji.id) {

            const Link = `https://cdn.discordapp.com/emojis/${customemoji.id}.${customemoji.animated ? "gif" : "png"}`

            const name = args.slice(1).join(" ");

            message.guild.emojis.create(

                `${Link}`,

                `${name}`

            ).catch(error => {

                console.log(error)

            })

            const Added = new MessageEmbed()
                .setColor("2b00ff" )
                .setDescription(`**<a:conay:856883094907912223> Emoji sunucunuza eklendi!**\n\n **<a:conay:856883094907912223> İsim:** \`${name}\``);

            return message.channel.send(Added).catch(e => {
                console.log(e) })

        } else {
            let CheckEmoji = parse(emoji, {
                assetType: "png"
            });
const eddmbedd = new Discord.MessageEmbed()
        .setColor('2b00ff')
              .setDescription(`<a:cred:856883111210909736> **Lütfen geçerli bir emoji girin!**\n\n<a:conay:856883094907912223> **Doğru kullanım:** \`.emoji-çal :emoji: <isim>\``)
              const eddffmbedd = new Discord.MessageEmbed()
              .setColor('2b00ff')
                    .setDescription(`<a:cred:856883111210909736> **Normal emojileri sunucunuya ekleyemezsin!**`)
        if (!CheckEmoji[0])
            
                return message.channel.send(eddmbedd);
                
            message.channel.send(eddffmbedd);

        }
}

exports.conf = {
    aliases: ["emojiçal","EMOJİ-ÇAL","EMOJİÇAL","emoji-yükle","emojiyükle","emojiekle","emoji-ekle","EMOJİ-EKLE", "EMOJİEKLE"]
}

exports.help = {
    name: "emoji-çal",
    description: "Başka sunucudan kullandığınız emojiyi sunucuya ekler",
    usage: "emoji-yükle <özel emoji>"
}