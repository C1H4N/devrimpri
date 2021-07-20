const fetch = require('node-fetch');

const Discord = require('discord.js');


  exports.run = async (client, message, args) => {

        let countries = args.join(" ");

        //Credit to Sarastro#7725 for the command :)

        const noArgs = new Discord.MessageEmbed()
       
        .setColor('#2b00ff')
        .setDescription('<a:cred:856883111210909736> Lütfen geçerli bir yer girin!\n<a:conay:856883094907912223> Örnek: **.korona all & .korona Turkey**')
        .setTimestamp()

        if(!args[0]) return message.channel.send(noArgs);

        if(args[0] === "all"){
            fetch(`https://covid19.mathdro.id/api`)
            .then(response => response.json())
            .then(data => {
                let confirmed = data.confirmed.value.toLocaleString()
                let recovered = data.recovered.value.toLocaleString()
                let deaths = data.deaths.value.toLocaleString()

                const embed = new Discord.MessageEmbed()
                .setTitle(`🌎Dünya COVID-19 İstatistik `)
                .addField('<a:conay:856883094907912223> Toplam Vaka', confirmed)
                .addField('<a:conay:856883094907912223> İyileşen', recovered)
                .addField('<a:conay:856883094907912223> Ölüm', deaths)
.setColor('#2b00ff')
                message.channel.send(embed)
            })
        } else {
            fetch(`https://covid19.mathdro.id/api/countries/${countries}`)
            .then(response => response.json())
            .then(data => {
                let confirmed = data.confirmed.value.toLocaleString()
                let recovered = data.recovered.value.toLocaleString()
                let deaths = data.deaths.value.toLocaleString()

                const embed = new Discord.MessageEmbed()
                .setTitle(`**${countries}** COVID-19 İstatistik `)
                .addField('<a:conay:856883094907912223> Toplam Vaka', confirmed)
                .addField('<a:conay:856883094907912223> İyileşen', recovered)
                .addField('<a:conay:856883094907912223> Ölüm', deaths)
.setColor('#2b00ff')
                message.channel.send(embed)
            }).catch(e => {
                return message.channel.send('<a:cred:856883111210909736> **Hatalı ülke!**')
            })
        }
    }

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["COV","CORONA","COVİD","KORONA","korona","corona"],
  permLevel: 0
};

exports.help = {
  name: 'cov',
  description: 'CS:GO kasa açma simülasyonu',
  usage: 'csgo-kasa-açma'
};