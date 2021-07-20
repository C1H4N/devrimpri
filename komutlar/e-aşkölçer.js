const discord = require('discord.js')
const Canvas = require('canvas')
const Spectrum = new Set();
module.exports.run = async (Client, message, args, prefix) => {
 if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 
    

    const canvas = Canvas.createCanvas(700, 250)
    const ctx = canvas.getContext("2d")

    const target = message.mentions.users.first()
    if(!target) return message.inlineReply("<a:cred:856883111210909736> **Kiminle aşkını ölçmek istediğini yazmadın!**")
    if(target.id == message.author.id) return message.inlineReply(":flushed: **Kendinle aşk yaşayamazsın.**")

    const bg = await Canvas.loadImage("https://media.discordapp.net/attachments/591976610551431188/863743331333570590/devrimlove.png")
    ctx.drawImage(bg, 0, 0, canvas.width, canvas.height)

    const avatar = await Canvas.loadImage(message.author.displayAvatarURL( { format: 'png' } ))
    ctx.drawImage(avatar, 100, 25, 200, 200)

    const TargetAvatar = await Canvas.loadImage(target.displayAvatarURL( { format: "png" } ))
    ctx.drawImage(TargetAvatar, 400, 25, 200, 200)


    const heart = await Canvas.loadImage('https://cdn.discordapp.com/attachments/716216765448978504/858607217728159744/unknown.png')
    const broken = await Canvas.loadImage('https://cdn.discordapp.com/attachments/716216765448978504/858607537238179840/unknown.png')
    const random = Math.floor(Math.random() * 99) + 1

    if(random >= 50) {
        ctx.drawImage(heart, 275, 60, 150, 150)
        const attachment = new discord.MessageAttachment(canvas.toBuffer(), 'love.png')
        const embed = new discord.MessageEmbed()
        .setDescription(`<@${message.author.id}> ❤️ <@${target.id}> = **%${random}**`)
        .attachFiles(attachment)
        .setImage(`attachment://love.png`)
        .setColor("2b00ff")
        return message.channel.send(embed)

    } else {
        ctx.drawImage(broken, 275, 60, 150, 150)
        const attachment = new discord.MessageAttachment(canvas.toBuffer(), 'broken.png')
        const embed = new discord.MessageEmbed()
        .setDescription(` <@${message.author.id}> 💔 <@${target.id}> = **%${random}**`)
        .attachFiles(attachment)
        .setImage(`attachment://broken.png`)
        .setColor("2b00ff")
        return message.channel.send(embed)

    }

}
 
exports.conf = {
        enabled: true,
        guildOnly: true,
        aliases: ['aşk-ölçer', 'ask-olcer', 'askolcer', 'ask', 'aşk',"aşkölçer","AŞK","AŞKÖLÇER","AŞK-ÖLÇER"],
        permLevel: 0
}
 
exports.help = {
        name: 'aşk-ölçer',
        description: 'İki kullanıcı sarasındaki aşkı ölçer.',
        usage: 'aşk-ölçer [@Kullanıcı] [@Kullanıcı]'
}
//Red Code
