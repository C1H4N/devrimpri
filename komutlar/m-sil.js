const discord = require('discord.js');
const Spectrum = new Set();
exports.run = async(client, message, args) => {
if (Spectrum.has(message.author.id)) {
           return message.inlineReply("<a:cred:856883111210909736> Bu Komutu `5` Saniyede Bir Kullanabilirsiniz!" ).then(message => message.delete({ timeout: 5000 }));
    } else {
        Spectrum.add(message.author.id);
        setTimeout(() => {
        
          Spectrum.delete(message.author.id);
        }, 5000);// milisaniye cinsinden
    } 
if (!message.member.hasPermission("MANAGE_MESSAGES")) return message.inlineReply(`<a:cred:856883111210909736> Bu komutu kullanabilmek için **Mesajları Yönet** iznine sahip olmalısın!`);
  if (!args[0] || isNaN(args[0])) return message.inlineReply(new discord.MessageEmbed().setDescription(`<a:cred:856883111210909736> **Silinecek mesaj miktarını belirtmelisin!**`).setColor("2b00ff"));
const embeddd = new discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription("<a:cred:856883111210909736> **2** adetten az mesaj silemem!")
if (args[0] < 2) return message.inlineReply(embeddd).then(message => message.delete({ timeout: 5000 }));
const eembeddd = new discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription("<a:cred:856883111210909736> **3000** adetten fazla mesaj silemem!")
if (args[0] > 3000) return message.inlineReply(eembeddd)
        await message.delete();
        let sayi = Number(args[0]);
        let silinen = 0;
        let argsx = args[0];
        for (var i = 0; i < (Math.floor(sayi / 100)); i++) {
            await message.channel.bulkDelete(100).then(r => silinen += r.size);
            sayi = sayi - 100;
            if (message.channel.messages.cache.size < 2) return;
        };
        if (sayi > 0) await message.channel.bulkDelete(sayi).then(r => silinen += r.size);
  
     if (r => silinen += r.size > 3) return  message.channel.send(new discord.MessageEmbed().setDescription(`<a:conay:856883094907912223> Başarıyla **${argsx}** adet mesaj silindi!`).setColor("#2b00ff")).then(msg => {
            msg.delete({ timeout: 6000 }) })        
};

exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ["temizle","SİL","TEMİZLE","CLEAR","clear"],
  permLevel: 3
};

exports.help = {
  name: 'sil',
  description: 'İstediğiniz kişiyi istediğiniz rolü verir.',
  usage: 'rol-ver [kullanıcı] [@rol]'
};