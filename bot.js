const discord = require("discord.js");
const fs=require('fs');
const Discord=require("discord.js");
const client = new Discord.Client();
const db = require('quick.db')
const moment = require("moment");
const ayarlar=require("./ayarlar.json");
const express = require('express');
const Canvacord = require('canvacord')
const smartestchatbot = require("smartestchatbot");
const x = new smartestchatbot.Client();
const Canvas = require("discord-canvas");
require("./inlineReply")




client.on("message", message => {
  let client = message.client;
  if (message.author.bot) return;
  if (!message.content.startsWith(ayarlar.prefix)) return;
  let command = message.content.split(' ')[0].slice(ayarlar.prefix.length);
  let params = message.content.split(' ').slice(1);
  let perms = client.yetkiler(message);
  let cmd;
  if (client.commands.has(command)) {
    cmd = client.commands.get(command);
  } else if (client.aliases.has(command)) {
    cmd = client.commands.get(client.aliases.get(command));
  }
  if (cmd) {
    if (perms < cmd.conf.permLevel) return;
    cmd.run(client, message, params, perms);
  }
})
client.on("ready", () => {
  console.log("------------[DEVRİM]------------")
  console.log("Sunucu Sayısı: " + client.guilds.cache.size)
  console.log("Kullanıcı Sayısı: " + client.guilds.cache.reduce((a, b) => a + b.memberCount, 0).toLocaleString())
  console.log("------------[DEVRİM]------------")
})

client.on("ready",() => {

var randomMesajlar = ["⚡.yardım","⚡.ekonomi","⚡discord.gg/ogrencininsesi"]
setInterval(function() {
    var randomMesajlar1 = randomMesajlar[Math.floor(Math.random() * (randomMesajlar.length))]
    client.user.setActivity(`${randomMesajlar1}`);}, 3 * 5000);
client.user.setStatus("online");
})


const log = message => {
  console.log(`[${moment().format("YYYY-MM-DD HH:mm:ss")}] ${message}`);
};


client.commands = new Discord.Collection();
client.aliases = new Discord.Collection();
fs.readdir('./komutlar/', (err, files) => {
  if (err) console.error(err);
  log(`${files.length} adet komut yüklemeye hazırlanılıyor.`);
  files.forEach(f => {
    let props = require(`./komutlar/${f}`);
    log(`${props.help.name.toUpperCase()}.`);
    client.commands.set(props.help.name, props);
    props.conf.aliases.forEach(alias => {
      client.aliases.set(alias, props.help.name);
    });
  });
});


client.reload = command => {
  return new Promise((resolve, reject) => {
    try {
      delete require.cache[require.resolve(`./komutlar/${command}`)];
      let cmd = require(`./komutlar/${command}`);
      client.commands.delete(command);
      client.aliases.forEach((cmd, alias) => {
        if (cmd === command) client.aliases.delete(alias);
      });
      client.commands.set(command, cmd);
      cmd.conf.aliases.forEach(alias => {
        client.aliases.set(alias, cmd.help.name);
      });
      resolve();
    } catch (e){
      reject(e);
    }
  });
};

client.load = command => {
  return new Promise((resolve, reject) => {
    try {
      let cmd = require(`./komutlar/${command}`);
      client.commands.set(command, cmd);
      cmd.conf.aliases.forEach(alias => {
        client.aliases.set(alias, cmd.help.name);
      });
      resolve();
    } catch (e){
      reject(e);
    }
  });
};

client.unload = command => {
  return new Promise((resolve, reject) => {
    try {
      delete require.cache[require.resolve(`./komutlar/${command}`)];
      let cmd = require(`./komutlar/${command}`);
      client.commands.delete(command);
      client.aliases.forEach((cmd, alias) => {
        if (cmd === command) client.aliases.delete(alias);
      });
      resolve();
    } catch (e){
      reject(e);
    }
  });
};

  
client.yetkiler = message => {
  if(!message.guild) {
	return; }
  let permlvl = -ayarlar.varsayilanperm  ;
  if(message.member.hasPermission("MANAGE_MESSAGES")) permlvl = 1;
  if(message.member.hasPermission("KICK_MEMBERS")) permlvl = 2;
  if(message.member.hasPermission("BAN_MEMBERS")) permlvl = 3;
  if(message.member.hasPermission("MANAGE_GUILD")) permlvl = 4;
  if(message.member.hasPermission("ADMINISTRATOR")) permlvl = 5;
  if(message.author.id === message.guild.ownerID) permlvl = 6;
  if(message.author.id === ayarlar.sahip) permlvl = 7;
  return permlvl;
};

//-----------------Etiket Prefix-----------------\\




client.on('message', async msg => {
  let prefix = "."
  if(msg.content == `<@!801130479201157192>`) return msg.inlineReply(`<a:conay:856883094907912223> Merhaba Prefixim \`${prefix}\`\n<a:conay:856883094907912223> **.yardım** yazarak komutlarımı görebilirsin.`);
});


client.setMaxListeners(30)


client.on("message", async msg => {

  let saas = await db.fetch(`saas_${msg.guild.id}`);

  if (saas == 'kapali') return;

  if (saas == 'acik') {

    if (msg.content.toLowerCase() == 'sa' || msg.content.toLowerCase() == 's.a' || msg.content.toLowerCase() == 'selamun aleyküm'|| msg.content.toLowerCase() == 'sea'|| msg.content.toLowerCase() == 'selam'|| msg.content.toLowerCase() == 'merhaba') {
const embeddffdd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription('**Aleyküm selam, hoş geldin :)**')
    msg.inlineReply(embeddffdd);

  }

  }

});


client.on("message", async msg => {
    if(msg.author.bot) return;
    
    let i = await db.fetch(`reklamFiltre_${msg.guild.id}`)  
          if (i == 'acik') {
              const reklam = ["https://","http://","discord.gg","://",".com",".gg"];
              if (reklam.some(word => msg.content.toLowerCase().includes(word))) {
                try {
                  if (!msg.member.hasPermission("BAN_MEMBERS")) {
                    msg.delete();   
                    
                    return msg.channel.send(`<a:cred:856883111210909736> ${msg.author}, **Sunucuda link engeli bulunuyor!**`).then(message => message.delete({ timeout: 5000 }));
                  }              
                } catch(err) {
                  console.log(err);
                }
              }
          }
          if (!i) return;
          });    



client.on("message", async msg => {
  if(msg.author.bot) return;
  if(msg.channel.type === "dm") return;
  let i = await db.fetch(`küfürE_${msg.channel.id}`)
    
  if (i == 'aktif') {
      const kufur = ["abaza","sg","pezemek","a    q","a   q","a  q","a q","s2k","4n4nı 2kerim","s2ş","s2kişlik","s2kişlik","SİK","sikecek","sik","abazan","aq","ağzınasıçayım","ahmak","am","amarım","ambiti","ambiti","amın","sıkeyim","amcığı","amcığın","amcığını","amcığınızı","amcık","amcıkhoşafı","amcıklama","amcıklandı","amcik","amck","amckl","amcklama","amcklaryla","amckta","amcktan","amcuk","amık","amına","amınako","amınakoy","amınakoyarım","amınakoyayım","amınakoyim","amınakoyyim","amınas","amınasikem","amınasokam","amınferyadı","amını","amınıs","amınoglu","amınoğlu","amınoğli","amısına","amısını","amina","aminakoyarim","aminakoyayım","aminakoyayim","aminakoyim","aminda","amindan","amindayken","amini","aminiyarraaniskiim","aminoglu","aminoglu","amiyum","amk","amkafa","amkçocuğu","amlarnzn","amlı","amm","amna","amnda","amndaki","amngtn","amnn","amq","amsız","amsiz","amuna","ana","anaaann","anal","anan","anana","anandan","ananı","ananı","ananın","ananınam","ananınamı","ananındölü","ananınki","ananısikerim","ananısikerim","ananısikeyim","ananısikeyim","ananızın","ananızınam","anani","ananin","ananisikerim","ananisikerim","ananisikeyim","ananisikeyim","anann","ananz","anas","anasını","anasınınam","anasıorospu","anasi","anasinin","angut","anneni","annenin","annesiz","aptal","aq","a.q","a.q.","aq.","atkafası","atmık","avrat","babaannesikaşar","babanı","babanın","babani","babasıpezevenk","bacına","bacını","bacının","bacini","bacn","bacndan","bitch","bok","boka","bokbok","bokça","bokkkumu","boklar","boktan","boku","bokubokuna","bokum","bombok","boner","bosalmak","boşalmak","çük","dallama","daltassak","dalyarak","dalyarrak","dangalak","dassagi","diktim","dildo","dingil","dingilini","dinsiz","dkerim","domal","domalan","domaldı","domaldın","domalık","domalıyor","domalmak","domalmış","domalsın","domalt","domaltarak","domaltıp","domaltır","domaltırım","domaltip","domaltmak","dölü","eben","ebeni","ebenin","ebeninki","ecdadını","ecdadini","embesil","fahise","fahişe","feriştah","ferre","fuck","fucker","fuckin","fucking","gavad","gavat","geber","geberik","gebermek","gebermiş","gebertir","gerızekalı","gerizekalı","gerizekali","gerzek","gotlalesi","gotlu","gotten","gotundeki","gotunden","gotune","gotunu","gotveren","göt","götdeliği","götherif","götlalesi","götlek","götoğlanı","götoğlanı","götoş","götten","götü","götün","götüne","götünekoyim","götünekoyim","götünü","götveren","götveren","götverir","gtveren","hasiktir","hassikome","hassiktir","hassiktir","hassittir","ibine","ibinenin","ibne","ibnedir","ibneleri","ibnelik","ibnelri","ibneni","ibnenin","ibnesi","ipne","itoğluit","kahpe","kahpenin","kaka","kaltak","kancık","kancik","kappe","kavat","kavatn","kocagöt","koduğmunun","kodumun","kodumunun","koduumun","mal","malafat","malak","manyak","meme","memelerini","oc","ocuu","ocuun","0Ç","o.çocuğu","orosbucocuu","orospu","orospucocugu","orospuçoc","orospuçocuğu","orospuçocuğudur","orospuçocukları","orospudur","orospular","orospunun","orospununevladı","orospuydu","orospuyuz","orrospu","oruspu","oruspuçocuğu","oruspuçocuğu","osbir","öküz","penis","pezevek","pezeven","pezeveng","pezevengi","pezevenginevladı","pezevenk","pezo","pic","pici","picler","piç","piçinoğlu","piçkurusu","piçler","pipi","pisliktir","porno","pussy","puşt","puşttur","s1kerim","s1kerm","s1krm","sakso","salaak","salak","serefsiz","sexs","sıçarım","sıçtığım","sıkecem","sicarsin","sie","sik","sikdi","sikdiğim","sike","sikecem","sikem","siken","sikenin","siker","sikerim","sikerler","sikersin","sikertir","sikertmek","sikesen","sikey","sikeydim","sikeyim","sikeym","siki","sikicem","sikici","sikien","sikienler","sikiiim","sikiiimmm","sikiim","sikiir","sikiirken","sikik","sikil","sikildiini","sikilesice","sikilmi","sikilmie","sikilmis","sikilmiş","sikilsin","sikim","sikimde","sikimden","sikime","sikimi","sikimiin","sikimin","sikimle","sikimsonik","sikimtrak","sikin","sikinde","sikinden","sikine","sikini","sikip","sikis","sikisek","sikisen","sikish","sikismis","sikiş","sikişen","sikişme","sikitiin","sikiyim","sikiym","sikiyorum","sikkim","sikleri","sikleriii","sikli","sikm","sikmek","sikmem","sikmiler","sikmisligim","siksem","sikseydin","sikseyidin","siksin","siksinler","siksiz","siksok","siksz","sikti","siktigimin","siktigiminin","siktiğim","siktiğimin","siktiğiminin","siktii","siktiim","siktiimin","siktiiminin","siktiler","siktim","siktimin","siktiminin","siktir","siktiret","siktirgit","siktirgit","siktirir","siktiririm","siktiriyor","siktirlan","siktirolgit","sittimin","skcem","skecem","skem","sker","skerim","skerm","skeyim","skiim","skik","skim","skime","skmek","sksin","sksn","sksz","sktiimin","sktrr","skyim","slaleni","sokam","sokarım","sokarim","sokarm","sokarmkoduumun","sokayım","sokaym","sokiim","soktuğumunun","sokuk","sokum","sokuş","sokuyum","soxum","sulaleni","sülalenizi","tasak","tassak","taşak","taşşak","s.k","s.keyim","vajina","vajinanı","xikeyim","yaaraaa","yalarım","yalarun","orospi","orospinin","orospının","orospı","yaraaam","yarak","yaraksız","yaraktr","yaram","yaraminbasi","yaramn","yararmorospunun","yarra","yarraaaa","yarraak","yarraam","yarraamı","yarragi","yarragimi","yarragina","yarragindan","yarragm","yarrağ","yarrağım","yarrağımı","yarraimin","yarrak","yarram","yarramin","yarraminbaşı","yarramn","yarran","yarrana","yarrrak","yavak","yavş","yavşak","yavşaktır","yrrak","zigsin","zikeyim","zikiiim","zikiim","zikik","zikim","ziksiin","ağzına","am","mk","amcık","amcıkağız","amcıkları","amık","amın","amına","amınakoyim","amınoğlu","amina","amini","amk","amq","anan","ananı","ananızı","ananizi","aminizi","aminii","avradını","avradini","anasını","b.k","bok","boktan","boşluk","dalyarak","dasak","dassak","daşak","daşşak","daşşaksız","durum","ensest","erotik","fahişe","fuck","g*t","g*tü","g*tün","g*tüne","g.t","gavat","gay","gerızekalıdır","gerizekalı","gerizekalıdır","got","gotunu","gotuze","göt","götü","götüne","götünü","götünüze","götüyle","götveren","götvern","guat","hasiktir","hasiktr","hastir","i.ne","ibne","ibneler","ibneliği","ipne","ipneler","it","iti","itler","kavat","kıç","kıro","kromusunuz","kromusunuz","lezle","lezler","nah","o.ç","oç.","okuz","orosbu","orospu","orospucocugu","orospular","otusbir","otuzbir","öküz","penis","pezevenk","pezevenkler","pezo","pic","piç","piçi","piçinin","piçler","pis","pok","pokunu","porn","porno","puşt","sex","s.tir","sakso","salak","sanane","sanane","sçkik","seks","serefsiz","serefsz","serefszler","sex","sıçmak","sıkerım","sıkm","sıktır","si.çmak","sicmak","sicti","sik","sikenin","siker","sikerim","sikerler","sikert","sikertirler","sikertmek","sikeyim","sikicem","sikiim","sikik","sikim","sikime","sikimi","sikiş","sikişken","sikişmek","sikm","sikmeyi","siksinler","siktiğim","siktimin","siktin","siktirgit","siktir","siktirgit","siktirsin","siqem","skiym","skm","skrm","sktim","sktir","sktirsin","sktr","sktroradan","sktrsn","snane","sokacak","sokarim","sokayım","sülaleni","şerefsiz","şerefsizler","şerefsizlerin","şerefsizlik","tasak","tassak","taşak","taşşak","travesti","yarak","yark","yarrağım","yarrak","yarramın","yarrk","yavşak","yrak","yrk","ebenin","ezik","o.ç.","orospu","öküz","pezevenk","piç","puşt","salak","salak","serefsiz","sik","sperm","bok","aq","a.q.","amk","am","amına","ebenin","ezik","fahişe","gavat","gavurundölü","gerizekalı","göte","götü","götüne","götünü","lan","mal","o.ç.","orospu","pezevenk","piç","puşt","salak","salak","serefsiz","sik","sikkırığı","sikerler","sikertmek","sikik","sikilmiş","siktir","sperm","taşak","totoş","yarak","yarrak","bok","aq","a.q.","amk","am","ebenin","fahişe","gavat","gerizakalı","gerizekalı","göt","göte","götü","götüne","götsün","piçsin","götsünüz","piçsiniz","götünüze","kıçınız","kıçınıza","götünü","hayvan","ibne","ipne","kahpe","kaltak","lan","mal","o.c","oc","manyak","o.ç.","oç","orospu","öküz","pezevenk","piç","puşt","salak","serefsiz","sik","sikkırığı","sikerler","sikertmek","sikik","sikiim","siktim","siki","sikilmiş","siktir","siktir","sperm","şerefsiz","taşak","totoş","yarak","yarrak","yosma","aq","a.q.","amk","amına","amınakoyim","amina","ammına","amna","sikim","sikiym","sikeyim","siktr","kodumun","amık","sikem","sikim","sikiym","s.iktm","s.ikerim","s.ktir","amg","am.k","a.mk","amık","rakı","rak","oruspu","oc","ananın","ananınki","bacının","bacını","babanın","sike","skim","skem","amcık","şerefsiz","piç","piçinoğlu","amcıkhoşafı","amınasokam","amkçocuğu","amınferyadı","amınoglu","piçler","sikerim","sikeyim","siktiğim","siktiğimin","amını","amına","amınoğlu","amk","ipne","ibne","serefsiz","şerefsiz","piç","piçkurusu","götün","götoş","yarrak","amcik","sıçarım","sıçtığım","aq","a.q","a.q.","aq.","a.g.","ag.","amınak","aminak","amınag","aminag","amınıs","amınas","ananı","babanı","anani","babani","bacını","bacini","ecdadını","ecdadini","sikeyim","sulaleni","sülaleni","dallama","dangalak","aptal","salak","gerızekalı","gerizekali","öküz","angut","dalyarak","sikiyim","sikeyim","götüne","götünü","siktirgit","siktirgit","siktirolgit","siktirolgit","siktir","hasiktir","hassiktir","hassiktir","dalyarak","dalyarrak","kancık","kancik","kaltak","orospu","oruspu","fahişe","fahise","pezevenk","pezo","kocagöt","ambiti","götünekoyim","götünekoyim","amınakoyim","aminakoyim","amınak","aminakoyayım","aminakoyayim","amınakoyarım","aminakoyarim","aminakoyarim","ananısikeyim","ananisikeyim","ananısikeyim","ananisikeyim","ananisikerim","ananısikerim","ananisikerim","ananısikerim","orospucocugu","oruspucocu","amk","amq","sikik","götveren","götveren","amınoğlu","aminoglu","amınoglu","gavat","kavat","anneni","annenin","ananın","ananin","dalyarak","sikik","amcık","siktir","piç","pic","sie","yarram","göt","meme","dildo","skcem","skerm","skerim","skecem","orrospu","annesiz","kahpe","kappe","yarak","yaram","dalaksız","yaraksız","amlı","s1kerim","s1kerm","s1krm","sikim","mq","4mcık","orospuçocukları", "oç"]
      
      if (kufur.some(word => msg.content.toLowerCase().startsWith(word))) {
          try {
            if (!msg.member.hasPermission("BAN_MEMBERS")) {
            msg.delete();  
        return msg.channel.send(`<a:cred:856883111210909736> ${msg.author}, **Bu kanalda küfür engeli bulunuyor!**`).then(message => message.delete({ timeout: 5000 }));
                  }              
          } catch(err) {
            console.log(err);
          }
        }
         
    }
    
    if (!i) return;
    });




client.on("message", msg => {
var dm = client.channels.cache.get("864519883186634823")
if(msg.channel.type === "dm") {
if(msg.author.id === client.user.id) return;
const botdm = new discord.MessageEmbed()
.setTitle(`${client.user.username} Dm`)
.setTimestamp()
.setColor("#2b00ff")
.setThumbnail(`${msg.author.avatarURL()}`)
.addField("Gönderen", msg.author.tag)
.addField("Gönderen ID", msg.author.id)
.addField("Gönderilen Mesaj", msg.content)

dm.send(botdm)

}
if(msg.channel.bot) return;
});





//---------------------------------|Mod-Log Sistemi Başlangıç|---------------------------------\\


client.on('messageDelete', async message   => { // mod-log
      let modlogs = db.get(`log_${message.guild.id}`)
    const modlogkanal = message.guild.channels.cache.find(kanal => kanal.id === modlogs);    
if (!modlogkanal) return;
  const embed = new Discord.MessageEmbed()
  .setColor("#2b00ff")
  .setTitle("MESAJ SİLİNDİ")
.setDescription(`<a:ytik:699127634780749874> <@!${message.author.id}> **adlı kullanıcı tarafından** <#${message.channel.id}> **kanalına gönderilen mesaj silindi!** \n\nSilinen Mesaj: **${message.content}**`)
  
  modlogkanal.send(embed);
  })




client.on('guildBanAdd', async (guild, user) => {
      let modlogs = db.get(`log_${guild.id}`)
    const modlogkanal = guild.channels.cache.find(kanal => kanal.id === modlogs);    
if (!modlogkanal) return;
  const embed = new Discord.MessageEmbed()
  .setTitle("ÜYE YASAKLANDI")
    .setColor("#2b00ff")
    .setDescription(`<a:ytik:699127634780749874> **Üye Sunucudan Yasaklandı!** \n<@!${user.id}>, ${user.tag}`)
    .setThumbnail(user.avatarURL({dynamic:true}))
   
  modlogkanal.send(embed);
  })


client.on('guildBanRemove', async (guild, user) => {
      let modlogs = db.get(`log_${guild.id}`)
    const modlogkanal = guild.channels.cache.find(kanal => kanal.id === modlogs);    
if (!modlogkanal) return;
  const embed = new Discord.MessageEmbed()
  .setTitle("YASAK KALDIRILDI")
    .setColor("#2b00ff")
    .setDescription(`<a:ytik:699127634780749874> **Sunucudan yasağı kaldırıldı!** \n<@!${user.id}>, ${user.tag}`)
    .setThumbnail(user.avatarURL({dynamic:true}))
    
  modlogkanal.send(embed);
  })


client.on('channelCreate', async channel  => {
      let modlogs = db.get(`log_${channel.guild.id}`)
    const modlogkanal = channel.guild.channels.cache.find(kanal => kanal.id === modlogs);    
if (!modlogkanal) return;
    if (channel.type === "text") {
                let embed = new Discord.MessageEmbed()
                    .setColor('#2b00ff')
                .setTitle("METİN KANALI OLUŞTURULDU")
                .setDescription(`<a:ytik:699127634780749874> ${channel.name} **Adlı Metin Kanalı Oluşturuldu!**`)
               
                modlogkanal.send({embed});
            };
            if (channel.type === "voice") {
                let embed = new Discord.MessageEmbed()
                .setColor('#2b00ff')
.setTitle("SES KANALI OLUŞTURULDU")
                .setDescription(`<a:ytik:699127634780749874> ${channel.name} **Adlı Ses Kanalı Oluşturuldu!**`)
             

                modlogkanal.send({embed});
            }
        
    })

client.on('channelDelete', async channel  => {
      let modlogs = db.get(`log_${channel.guild.id}`)
    const modlogkanal = channel.guild.channels.cache.find(kanal => kanal.id === modlogs);    
if (!modlogkanal) return;
    if (channel.type === "text") {
                let embed = new Discord.MessageEmbed()
                    .setColor('#2b00ff')
.setTitle("METİN KANALI SİLİNDİ")
                .setDescription(`<a:ytik:699127634780749874> ${channel.name} **Adlı Metin Kanalı  Silindi**`)
              
                modlogkanal.send({embed});
            };
            if (channel.type === "voice") {
                let embed = new Discord.MessageEmbed()
                .setColor('#2b00ff')
.setTitle("SES KANALI SİLİNDİ")
                .setDescription(`<a:ytik:699127634780749874> ${channel.name} **Adlı Ses Kanalı Silindi**`)
           
                modlogkanal.send({embed});
            }
    })

client.on('roleDelete', async role   => { 
      let modlogs = db.get(`log_${role.guild.id}`)
    const modlogkanal = role.guild.channels.cache.find(kanal => kanal.id === modlogs);    
if (!modlogkanal) return;
  const embed = new Discord.MessageEmbed()
  .setColor("#2b00ff")
  .setTitle("ROL SİLİNDİ")
.setDescription(`<a:ytik:699127634780749874> Silinen Rol: **${role.name}**`)
  
  modlogkanal.send(embed);
  })


client.on('emojiDelete', async emoji   => { 
      let modlogs = db.get(`log_${emoji.guild.id}`)
    const modlogkanal = emoji.guild.channels.cache.find(kanal => kanal.id === modlogs);    
if (!modlogkanal) return;
  const embed = new Discord.MessageEmbed()
  .setColor("#2b00ff")
  .setTitle("EMOJİ SİLİNDİ")
.setDescription(`<a:ytik:699127634780749874> Silinen Emoji: **${emoji.name}**`)
  
  modlogkanal.send(embed);
  })



client.on('roleCreate', async role   => { 
      let modlogs = db.get(`log_${role.guild.id}`)
    const modlogkanal = role.guild.channels.cache.find(kanal => kanal.id === modlogs);    
if (!modlogkanal) return;
  const embed = new Discord.MessageEmbed()
  .setColor("#2b00ff")
  .setTitle("ROL OLUŞTURULDU")
.setDescription(`<a:ytik:699127634780749874> Oluşturulan Rol: **${role.name}**`)
  
  modlogkanal.send(embed);
  })


client.on("messageUpdate", async (oldMsg, newMsg) => {
  if (oldMsg.author.bot) return;
  var user = oldMsg.author;
  if (db.has(`log_${oldMsg.guild.id}`) === false) return;
  var kanal = oldMsg.guild.channels.cache.get(db.fetch(`log_${oldMsg.guild.id}`).replace("<#", "").replace(">", ""))
  if (!kanal) return;
  const embed = new Discord.MessageEmbed()
  .setTitle("MESAJ DÜZENLENDİ")
  .setColor("#2b00ff")
  .addField("Kullanıcı", oldMsg.author.tag, true)
  .addField("Eski Mesaj",`  ${oldMsg.content}  `)
  .addField("Yeni Mesaj", `${newMsg.content}`)
  .setThumbnail(oldMsg.author.avatarURL)
  kanal.send(embed);  
        
    })


client.on('emojiCreate', async emoji   => { 
      let modlogs = db.get(`log_${emoji.guild.id}`)
    const modlogkanal = emoji.guild.channels.cache.find(kanal => kanal.id === modlogs);    
if (!modlogkanal) return;
  const embed = new Discord.MessageEmbed()
  .setColor("#2b00ff")
  .setTitle("EMOJİ EKLENDİ")
.setDescription(`<a:ytik:699127634780749874> Eklenen Emoji: **${emoji.name}**`)
 
  modlogkanal.send(embed);
  })



//CAPSENGEL

function percentage(partialValue, totalValue) {
   return (100 * partialValue) / totalValue;
} 

client.on('message', async(message) => {
if (!message.guild) return
let acikmi = await db.fetch(`${message.guild.id}.capsengel`)
if (!acikmi) return
if (message.author.bot) return
if (message.member.hasPermission("MANAGE_MESSAGES")) return
let matched = message.content.replace(/[^A-Z]/g, "").length
let yuzde = percentage(matched, message.content.length)
if (Math.round(yuzde) > acikmi.yuzde) {
  message.delete()
  
  message.channel.send(new Discord.MessageEmbed().setColor("2b00ff").setDescription("<@"+(message.author.id)+"> **<a:cred:856883111210909736> Bu sunucuda büyük harfle yazma engeli bulunmaktadır!**")).then(msg=>msg.delete({timeout:5000}))
}else{return}
})


client.on("guildMemberRemove", async (member, message,guild) => {

  if (db.has(`gçkanal_${member.guild.id}`) === false) return;
  var canvaskanal = member.guild.channels.cache.get(db.fetch(`gçkanal_${member.guild.id}`));
  if (!canvaskanal) return;

  
  let avatarURL = member.user.displayAvatarURL({ format: 'png', dynamic: true}) ;
const image = await new Canvas.Goodbye()
  .setUsername(member.user.username)
  .setDiscriminator(member.user.discriminator)
  .setMemberCount(member.guild.memberCount)
  .setGuildName(member.guild.name)
  .setAvatar(avatarURL)
  .setColor("border", "#8015EA")
  .setColor("username-box", "#0a10fd")
  .setColor("discriminator-box", "#0a10fd")
  .setColor("message-box", "#8015EA")
  .setColor("title", "#8015EA")
.setOpacity("username-box","0.0")
.setOpacity("avatar","0.0")
.setOpacity("border","0.0")
.setOpacity("message-box","0.0")
.setText("title", "")
.setOpacity("discriminator-box","0.0")
  .setColor("avatar", "#8015EA")
  .setBackground("https://media.discordapp.net/attachments/854045568951386132/867071064072912916/grsaz.png")
  .toAttachment();
 
const attachment = new Discord.MessageAttachment(image.toBuffer(), "devrim-leave.png");
 
canvaskanal.send(attachment);
  
});

client.on("guildMemberAdd", async member => {
  if (db.has(`gçkanal_${member.guild.id}`) === false) return;
  var canvaskanal = member.guild.channels.cache.get(db.fetch(`gçkanal_${member.guild.id}`));

  if (!canvaskanal || canvaskanal ===  undefined) return;
  let avatarURL = member.user.displayAvatarURL({ format: 'png', dynamic: true}) ;
const image = await new Canvas.Welcome()
.setUsername(member.user.username)
  .setDiscriminator(member.user.discriminator)
  .setMemberCount(member.guild.memberCount)
  .setGuildName(member.guild.name)
  .setAvatar(avatarURL)
  .setColor("border", "#8015EA")
  .setColor("username-box", "#0a10fd")
  .setColor("discriminator-box", "#0a10fd")
  .setColor("message-box", "#8015EA")
  .setColor("title", "#8015EA")
.setOpacity("username-box","0.0")
.setOpacity("border","0.0")
.setOpacity("message-box","0.0")
.setText("title", "")
.setOpacity("discriminator-box","0.0")
  .setColor("avatar", "#8015EA")
  .setBackground("https://media.discordapp.net/attachments/854045568951386132/867068901421744128/ds2.png")
  .toAttachment();
 
const attachment = new Discord.MessageAttachment(image.toBuffer(), "devrim-join.png");
 
canvaskanal.send(attachment);
});


// SAYAÇ SİSTEMİ

client.on("guildMemberAdd", async member => {
  let kanal = await db.fetch(`sayacK_${member.guild.id}`);
  if (!kanal) return;
  let sayaç = await db.fetch(`sayacS_${member.guild.id}`);
    let sonuç = sayaç - member.guild.memberCount;
  let mesaj = await db.fetch(`sayacHG_${member.guild.id}`)
   
const embedddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription("<a:conay:856883094907912223> **"+ member.user.tag + "** sunucuya katıldı, **" + sayaç + "** kişi olmamıza **" + sonuç + "** kişi kaldı! **" + member.guild.memberCount + "** kişiyiz!")
  
  if (!mesaj) {
    return client.channels.cache.get(kanal).send(embedddd);
  }

  if (member.guild.memberCount == sayaç) {
    return client.channels.get(kanal).send(`<a:conay:856883094907912223> **Hedefe ulaştık, sayaç sıfırlandı!** \`${member.guild.memberCount}\` **kişiyiz!**`)
    await db.delete(`sayacK_${member.guild.id}`)
    await db.delete(`sayacS_${member.guild.id}`)
    await db.delete(`sayacHG_${member.guild.id}`)
    await db.delete(`sayacBB_${member.guild.id}`)
  }
  if (mesaj) {

    let mesaj31 = mesaj.replace("-uyetag-", `${member.user.tag}`).replace("-server-", `${member.guild.name}`).replace("-uyesayisi-", `${member.guild.memberCount}`).replace("-botsayisi-", `${member.guild.members.filter(m => m.user.bot).size}`).replace("-kanalsayisi-", `${member.guild.channels.size}`).replace("-kalanuye-", `${sonuç}`).replace("-hedefuye-", `${sayaç}`)
    return client.channels.cache.get(kanal).send(mesaj31);
    
  }
});

client.on("guildMemberRemove", async member => {

  let kanal = await db.fetch(`sayacK_${member.guild.id}`);
  let sayaç = await db.fetch(`sayacS_${member.guild.id}`);
  let sonuç = sayaç - member.guild.memberCount;
  let mesaj = await db.fetch(`sayacBB_${member.guild.id}`)
  if (!kanal) return;
  if (!sayaç) return;
   

  if (!mesaj) {
const embedddddad = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription("<a:cred:856883111210909736> **" + member.user.tag + "** sunucudan ayrıldı, **" + sayaç + "** kişi olmamıza **" + sonuç + "** kişi kaldı. **" + member.guild.memberCount + "** kişiyiz!")
    return client.channels.cache.get(kanal).send(embedddddad);
      }

  if (mesaj) {
    let mesaj31 = mesaj.replace("-uye-", `${member.user.tag}`).replace("-server-", `${member.guild.name}`).replace("-uyesayisi-", `${member.guild.memberCount}`).replace("-botsayisi-", `${member.guild.members.filter(m => m.user.bot).size}`).replace("-kanalsayisi-", `${member.guild.channels.cache.size}`).replace("-kalanuye-", `${sonuç}`).replace("-hedefuye-", `${sayaç}`)
    return client.channels.cache.get(kanal).send(mesaj31);
  }
});

///////////////////////LEVEL

client.on("message", async (message) => {
    

   


    let levelsistem = await db.fetch(`levelsistemi${message.guild.id}`);

  if (levelsistem == 'kapali') return;

  if (levelsistem == 'acik') {


 client.cooldown = new Discord.Collection();
          client.config = {
          cooldown: 1 * 1000
          }
          client.db = require("quick.db");
          
              if (!message.guild || message.author.bot) return;
              
              xp(message)
    if(message.content.startsWith(`.rank`)) {
    if(message.author.bot) return;
    var user = message.mentions.users.first() || message.author;
    var level = db.fetch(`guild_${message.guild.id}_level_${user.id}`) || 0;
    var currentxp = db.fetch(`guild_${message.guild.id}_xp_${user.id}`) || 0;


    var xpNeeded = level * 500 + 500 // 500 + 1000 + 1500       
let herkes = client.db.all().filter(i => i.ID.startsWith("exp_")).sort((a, b) => b.data - a.data);
        let i = herkes.map(x => x.ID).indexOf(`exp_${user.id}`) + 1;
    const rankcard = new Canvacord.Rank()
        .setAvatar(user.displayAvatarURL({format: 'png', dynamic: true}))
        .setCurrentXP(db.fetch(`guild_${message.guild.id}_xp_${user.id}`) || 0)
        .setRequiredXP(xpNeeded)
        .setStatus(user.presence.status)
        .setLevel(db.fetch(`guild_${message.guild.id}_level_${user.id}`) || 0)
        .setRank(Number(i), "SIRA", false)
        .setProgressBar("#ffffff", "COLOR")
        .setOverlay("#000000")
        .setRankColor("#ffffff")
        .setProgressBarTrack("#808080")
        .setLevelColor("#ffffff")
        .setUsername(user.username)
        .setDiscriminator(user.discriminator)
        .setBackground("IMAGE", "https://img.freepik.com/free-vector/abstract-banner-background-with-red-shapes_1361-3348.jpg?size=626&ext=jpg")
        rankcard.build()
        .then(data => {
            const atta = new Discord.MessageAttachment(data, "rank.png")
            message.inlineReply(atta)
        })
    }
    function xp(message) {

        if(message.author.bot) return
        const randomNumber = Math.floor(Math.random() * 10) + 15;
        db.add(`guild_${message.guild.id}_xp_${message.author.id}`, randomNumber) 
        db.add(`guild_${message.guild.id}_xptotal_${message.author.id}`, randomNumber)
        var level = db.get(`guild_${message.guild.id}_level_${message.author.id}`) || 1
        var xp = db.get(`guild_${message.guild.id}_xp_${message.author.id}`)
        var xpNeeded = level * 500;
        if(xpNeeded < xp){
            var newLevel = db.add(`guild_${message.guild.id}_level_${message.author.id}`, 1) 
            db.subtract(`guild_${message.guild.id}_xp_${message.author.id}`, xpNeeded)
const embesdddd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> Tebrikler! ${message.author}, **${newLevel} levele** ulaştın!`)
            message.channel.send(embesdddd)
        }
    }
    

}
}
)             
/////LEVELBİTTİ


client.on("guildCreate", guild => {
  const murat = new discord.MessageEmbed()

    .setTitle(`Sunucuya Eklendim`)
    .setTimestamp()
    .setColor("#2b00ff")
    .setThumbnail(guild.iconURL())
    .addField(`Sunucu İsmi`, guild.name)
.addField(`Sahip`, guild.owner)
    .addField(`Sunucu ID`, guild.id)
    .addField(`Üye Sayısı`, guild.memberCount);
  client.channels.cache.get("864158924356714536").send(murat);
});
client.on("guildDelete", guild => {
  const murat = new discord.MessageEmbed()

    .setTitle(`Sunucudan çıkarıldım`)
    .setTimestamp()
    .setColor("#2b00ff")
    .setThumbnail(guild.iconURL())
    .addField(`Sunucu İsmi`, guild.name)
.addField(`Sahip`, guild.owner)
    .addField(`Sunucu ID`, guild.id)
    .addField(`Üye Sayısı`, guild.memberCount);
  client.channels.cache.get("864158924356714536").send(murat);
});


//---------------------------------|Afk Sistemi|---------------------------------\\
const ms = require("parse-ms");
const { DiscordAPIError } = require("discord.js");

client.on("message", async message => {

  if (message.author.bot) return;
  if (!message.guild) return;
  if (message.content.includes(`afk`)) return;

  if (await db.fetch(`afk_${message.author.id}`)) {
    db.delete(`afk_${message.author.id}`);
    db.delete(`afk_süre_${message.author.id}`);

    const embed = new Discord.MessageEmbed()

      .setColor("2b00ff")
      
      .setDescription(`<a:conay:856883094907912223> Hoş geldin! <@${message.author.id}> artık **AFK** değilsin.`);

    message.inlineReply(embed);
  }

  var USER = message.mentions.users.first();
  if (!USER) return;
  var REASON = await db.fetch(`afk_${USER.id}`);

  if (REASON) {
    let süre = await db.fetch(`afk_süre_${USER.id}`);
    let timeObj = ms(Date.now() - süre);

    const afk = new Discord.MessageEmbed()

      .setColor("2b00ff")
      .setDescription(
        `**BU KULLANICI AFK**\n\n**<a:conay:856883094907912223> Afk Olan Kullanıcı:** <@${USER.id}>\n**<a:conay:856883094907912223> Afk Süresi:** \`${timeObj.hours}saat\` \`${timeObj.minutes}dakika\` \`${timeObj.seconds}saniye\`\n**<a:conay:856883094907912223> Sebep:** \`${REASON}\``
      );

    message.channel.send(afk);
  }
});



/// OTOROL SİSTEMİ

client.on("guildMemberAdd", async member => {
  let kanal = await db.fetch(`otoRK_${member.guild.id}`);
  let rol = await db.fetch(`otoRL_${member.guild.id}`);
  let mesaj = db.fetch(`otoRM_${member.guild.id}`);
  if (!rol) return;

  if (!mesaj) {
const embeddkdd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **${member.user.tag}**, sunucuya katıldı!\n\n<a:conay:856883094907912223> <@&${rol}> rolü verildi!`)
    client.channels.cache.get(kanal).send(embeddkdd);
    return member.roles.add(rol);
  }

  if (mesaj) {
    var mesajs = mesaj.replace("-uye-", `${member.user}`).replace("-uyetag-", `${member.user.tag}`).replace("-rol-", `${member.guild.roles.cache.get(rol).name}`).replace("-server-", `${member.guild.name}`).replace("-uyesayisi-", `${member.guild.memberCount}`).replace("-botsayisi-", `${member.guild.members.cache.filter(m => m.user.bot).size}`).replace("-kanalsayisi-", `${member.guild.channels.cache.size}`);
    member.roles.add(rol);
    return client.channels.cache.get(kanal).send(mesajs);
     }
});


exports.toFancyNum = function(num){
	var parts = num.toString().split(".");
	parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
	return parts.join(".");
}



//yapay zeka
client.on("message", async message => {
if(!message.guild) return;
if (message.author.bot) return; 
if(db.has(`aichat_${message.guild.id}`)){
    if(message.channel.id == db.fetch(`aichat_${message.guild.id}`)){
    message.content = message.content
    .replace(/@(everyone)/gi, "everyone")
    .replace(/@(here)/gi, "here");
  if (message.content.includes(`@`)) {
    return message.reply(`**Kimseye etiket atıp rahatsız etme😭**`);
  }
  
  message.channel.startTyping();
  if (!message.content)
    return message.channel.send("**Yalnızca mesajları cevaplayabilirim.**😭");
  x.chat({
    message: message.content,
    name: client.user.username,
    owner: "Cihan",
    user: message.author.id,
    language: "tr"
  }).then(reply => {
    message.inlineReply(`${reply}`);
  });
  message.channel.stopTyping();
}}})

/// tag

client.on('guildMemberAdd', async member => {
   let kanal = await db.fetch(`ototagK_${member.guild.id}`);
  let emran = await db.fetch(`ototagg${member.guild.id}`);
let mesaj = db.fetch(`ototM_${member.guild.id}`);
  if (!emran) return;
  let tanersins;
  if (emran == null) tanersins = member.setNickname(`${member.user.username}`)
  else tanersins = member.setNickname(`${emran} ${member.user.username}`)
if (!mesaj) {
const embeddkdd = new Discord.MessageEmbed()
  .setColor('2b00ff')
        .setDescription(`<a:conay:856883094907912223> **${member.user.tag}** sunucuya katıldı!\n\n<a:conay:856883094907912223> **${emran}** tagı verildi!`)
    client.channels.cache.get(kanal).send(embeddkdd);
    
  }
});

client.login(process.env.token)
