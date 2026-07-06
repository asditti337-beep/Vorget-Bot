
const token = process.env.TOKEN
const statusname = `Vorget Team` // الاسم ب حاله البوت

  
// ــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ

const color = '#691010' // لون الامبيد  Hex
const Image = '' // الصورة الي تجي كبيره تحت
const Thumbnail = '' // الصورة الي تجي صغيره فوق يمين
const footericon = '' // الصوره الي تجي جمب الكلام الصغير 


 //ــــــــــــــــــــــــــــــــــــــــــــــــــ
 
  const Discord = require("discord.js");
  const { Client, Message, MessageEmbed, Collection } = require("discord.js");
  const colors = require("colors");
  const fs = require("fs");
  const { Modal,TextInputComponent } = require('discord.js');
  const schedule = require('node-schedule');
  const { MessageActionRow } = require('discord.js');
  const { ActionRowBuilder, MessageButton, ButtonStyle, Events } = require('discord.js');
  const {  Intents, MessageSelectMenu } = require('discord.js');
  const { MessageAttachment } = require('discord.js');
  const { promises: fsPromises } = require('fs');

  const hastebin = require('hastebin');
  const { createTranscript } = require("discord-html-transcripts");
  const ms = require('ms');
 
  const db = require('pro.db')
  const moment = require('moment');

  const client = new Client({
    messageCacheLifetime: 60,
    fetchAllMembers: false,
    messageCacheMaxSize: 10,
    restTimeOffset: 0,
    restWsBridgetimeout: 100,
    shards: "auto",
    allowedMentions: {
      parse: ["roles", "users", "everyone"],
      repliedUser: true,
    },
    partials: ["MESSAGE", "CHANNEL", "REACTION"],
    intents: 32767,
  });
  module.exports = client;
  
  
client.once('ready', () => {
       console.log(`
██╗   ██╗ ██████╗ ██████╗  ██████╗ ███████╗████████╗
██║   ██║██╔═══██╗██╔══██╗██╔════╝ ██╔════╝╚══██╔══╝
██║   ██║██║   ██║██████╔╝██║  ███╗█████╗     ██║
╚██╗ ██╔╝██║   ██║██╔══██╗██║   ██║██╔══╝     ██║
 ╚████╔╝ ╚██████╔╝██║  ██║╚██████╔╝███████╗   ██║
  ╚═══╝   ╚═════╝ ╚═╝  ╚═╝ ╚═════╝ ╚══════╝   ╚═╝

Bot Ready!
`);
    console.log('');
client.user.setPresence({
activities: [{ name: statusname, type: 'STREAMING', url: '' }],
status: 'dnd'
  });
});

  
  client.setMaxListeners(0)
  
   client.voiceManager = new Collection();
  client.aliases = new Collection();
  client.events = new Collection();
  client.cooldowns = new Collection();
  client.slashCommands = new Collection();
  client.commands = new Collection();
   
client.login(process.env.TOKEN)
client.login(process.env.TOKEN).catch((e) => { console.log((e.message).red.bold) })
  
  
  const express = require('express');
  const { ifError } = require("assert");
  const app = express();
  const port = 0;
  app.all('/', (req, res) => {
    res.send(`Express Activated`);
    res.end();
  });
  app.listen(port);
  
   
  //----------------
  
  
  const { createLogger, transports, format, startTimer } = require('winston');
  const path = require('path');
  const { log } = require("console");
  
  const logger = createLogger({
    level: 'error',
    format: format.combine(
      format.timestamp(),
      format.json(),
    ),
    transports: [
      new transports.File({ filename: path.join(__dirname, 'Logs', 'Errors.json') }),
    ],
  });
  client.on('error', error => {
    console.error('Discord.js error:', error);
    logger.error('Discord.js error:', error);
  });
  client.on('warn', warning => {
    console.warn('Discord.js warning:', warning);
  });
  let antiCrashLogged = false;
  process.on('unhandledRejection', (reason, p) => {
    if (!antiCrashLogged) {
      console.error('[antiCrash] :: Unhandled Rejection/Catch');
      console.error(reason, p);
      logger.error('[antiCrash] :: Unhandled Rejection/Catch', { reason, p });
      antiCrashLogged = true;
    }
  });
  process.on('uncaughtException', (err, origin) => {
    if (!antiCrashLogged) {
      console.error('[antiCrash] :: Uncaught Exception/Catch');
      console.error(err, origin);
      logger.error('[antiCrash] :: Uncaught Exception/Catch', { err, origin });
      antiCrashLogged = true;
    }
  });
  process.on('uncaughtExceptionMonitor', (err, origin) => {
    if (!antiCrashLogged) {
      console.error('[antiCrash] :: Uncaught Exception/Catch (MONITOR)');
      console.error(err, origin);
      logger.error('[antiCrash] :: Uncaught Exception/Catch (MONITOR)', { err, origin });
      antiCrashLogged = true;
    }
  });
  process.on('multipleResolves', (type, promise, reason) => {
    if (!antiCrashLogged) {
      console.error('[antiCrash] :: Multiple Resolves');
      console.error(type, promise, reason);
      logger.error('[antiCrash] :: Multiple Resolves', { type, promise, reason });
      antiCrashLogged = true;
    }
  });
    
      const cron = require('node-cron');

      const discordModals = require('discord-modals');
  
//--------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------


// ايموجيات
const ruless = ''; 
const saave = ''; 
const gang = '';
const third = '';
// --------------------------------------------------------------------------------------------------------
client.on("messageCreate", message => {
  if (message.content === "!menu") {

      const requiredRole = '1510455372152836217';

      if (!message.member.roles.cache.has(requiredRole)) {
          return message.reply('ليس لديك صلاحية استخدام هذا الأمر.');
      }

      message.delete();

      let embed = new Discord.MessageEmbed()
          .setAuthor({
              name: message.guild.name,
              iconURL: message.guild.iconURL()
          })
          .setDescription(`**
> Vorget Team جميع القوانين التابعه لسيرفر
> نرجوا منك إتباع جميع القوانين لكي لا يتم محاسبتك
**`)
          .setColor(color)
          .setFooter({
              text: `Vorget Team`,
              iconURL: Thumbnail
          })
          .setImage(Image)
          .setThumbnail(Thumbnail);

      let row = new Discord.MessageActionRow()
          .addComponents(
              new Discord.MessageSelectMenu()
                  .setCustomId('selectruless')
                  .setPlaceholder('Click Here')
                  .addOptions(
                      {
                          label: 'القوانين العامة',
                          emoji: ruless,
                          value: 'rr1',
                      },
                      {
                          label: 'قوانين الأجرام',
                          emoji: ruless,
                          value: 'rr2',
                      },
                      {
                          label: 'قوانين المطاعم و الورش',
                          emoji: ruless,
                          value: 'rr3',
                      },
                      {
                          label: 'المناطق الآمنه',
                          emoji: "",
                          value: 'rr4',
                      },
                      {
                          label: 'ألية التحذيرات والباندات',
                          emoji: "",
                          value: 'rr5',
                      }
                  )
          );

      message.channel.send({
          embeds: [embed],
          components: [row]
      });
  }
});
  






    client.on("interactionCreate", async interaction => {
      if (!interaction.isSelectMenu()) return;
      if (!interaction.customId === "selectruless")return;
    const th = interaction.values[0]
    if (th === 'rr1') {
    
      let embed = new Discord.MessageEmbed()
    .setThumbnail(Thumbnail)
      .setDescription(`**
      \`\`\`md
      - تعريف الحياة الواقعية
\`\`\`
\`\`\`cs
# يجب عليك تقمص الشخصية داخل الرول بلاي سواء كانت شخصيتك - مسعف، محامي، عسكري، عصابه، مواطن سواء شاب او رجل مسن
\`\`\`

\`\`\`md
      - تعريف تقدير الحياة
\`\`\`
\`\`\`cs
# يجب عليك تقدير موقفك في اي حالة كنت متواجد فيها
\`\`\`
 
\`\`\`cs
          # القوانين العامة 
\`\`\`
\`\`\`md
1. يمنع التواصل الغير شرعي " Meta Gaming " .

2. ممنوع استخدام المركبة ك سلاح " VDM " .

3. ممنوع القتل العشوائي " RDM " .

4. يجب بناء كاركتر خاص فيك وتقمصه بشكل ممتاز بالاقوال والافعال .

5- يمنع اهانة الشخص المسقط بأي حال من الأحوال .

6. يمنع تقليد ملابس الشرطه والاسعاف .

7. يمنع الخروج عن الرول بلاي داخل السيرفر لأي سبب من الاسباب .

8. امر /ooc يستخدم للمشاكل الخارجه عن الاربي .

9. في حال اسقطت يحق لك التحدث عن الالم فقط ويمنع التحدث طبيعي .

10. يمنع استخدام القلتشات او الثغرات البرمجيه والهاك وعقوبتها باند نهائي .

11. لا يحق لك تحريك الجثه الا بغرض المساعده .

12. يمنع اي اتفاق خارج الرول بلاي .

13. يجب تشغيل برنامج التصوير مع الصوت اثناء اللعب ( 20د ) .

14. يمنع التدخل في سيناريو قائم .

15. الشخصنه ممنوعه منعا باتا بجميع انواعها .

16. يمنع على المسعفين التواجد في مكان طلق نار الا بعد التأكد ان المكان خالي .

17. ترابط الشخصيه الاولى مع الثانيه ممنوع .

18. ممنوع الكلام المشفر .

19. يمنع تعبئة البيانات في حال وجود المسعفين .

20. يمنع الخروج من السيرفر اثناء السيناريو

21. يمنع منعاً باتا لبس عدة الغوص خارج البحر .

22. يمنع منعاً باتاً ان يطلق السائق النار

23. يجب إحترام الجميع والتعامل معهم على مايقتضيه الواقع ويمنع إهانتهم أو إستفزازهم بطرق غير أخلاقية ويمنع الكلام الجنسي .

24.  يمنع القفز بالمركبة قفزات انتحاريه .

25. في حال تحللت يجب عليك نسيات المتسبب بموتك .

26. يجب عليك اخذ جميع المواقف الجدية بشكل جدي مثل: مواجهة عسكري او محامي او مسعف .

27. التعرف على الشخص يكون عن طريق الشكل ويمنع التعرف عليه من صوته .

28. يجب عليك ان تقدر حياتك والخوف على نفسك في حالة تم تهديدك وليس لديك الاستطاعة على المقاومة .
اي بمعنى ان تكون مسُلح وامامك 3 مسلحين
وايضا يمنع مقاومة السلاح الابيض في حال كنت اعزل

29. يمنع استخدام اي ملف يضر بيئة اللعب .

30. يمنع خطف او تعرّض المسعفين .

31. يمنع سرقة اغراض الشرطة او المسعفين .

32. يمنع التربص للموظفين الحكوميين  وانتظار الشخص عند  مقر الوظيفة او نقاط التوقف .

33. يمنع ازعاج موظفين المطاعم والورش والعساكر والمسفعين في اماكن العمل او التلفظ عليهم .

34. يمنع الاحتماء والاستفزاز وبيع الممنوعات او الاعلان عنها بالمناطق الآمنة ، ويحق استكمال السيناريو في حال الاحتماء بمناطق امنه الا مركز الشرطة  .

35. يمنع حمل اللاعب اثناء ركوب المركبة وايضا اثناء وجود اطلاق نار ( فايت ) .

36. في حال فقدان اربع اطارات من المركبة يمنع استكمال قيادتها

37. يمنع التعرف على الاشخاص من خلال اعطاء ايتم او الايدي منعا باتا ( الكذب على الشخص باسمك وعند اعطاءه ايتم يتم التعرف على الاسم ) 

38. يجب عليك اخذ جميع المواقف الجدية بشكل جدي مثل: مواجهة عسكري او محامي او مسعف .

\`\`\`

**`)
      .setColor(color)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else
    if (th === 'rr2') {
  
      let embed = new Discord.MessageEmbed()
      .setThumbnail(Thumbnail)
        .setDescription(`**
   
        \`\`\` md
        - تعريف الأجرام
\`\`\`
\`\`\`cs
# يجب عليك قياس وضعك بالحياة الواقعية عند الإجرام او كنت مخطوف، بالقوة او الخوف
\`\`\`

\`\`\`cs
        # قوانين الأجرام
\`\`\`
\`\`\`md
1. يمنع مقاومة السلاح الابيض في حال عدم وجود اي سلاح باليد ، ايضا يمنع مقاومة السلاح الناري بسلاح ابيض 

2. يجب على المواطن المخطوف تقمص شخصية الرهينة .

3. في حال خطف الرهينة يجب على الخاطف التوجة الى مكان التفاوض في اسرع وقت ممكن وعدم اطالة عملية الخطف .

4. اذا خطفت مواطن واصبح رهينه ، لديك فقط 20 دقيقه لبداية تنفيذ السيناريو وفي حال تم تخطي هذي المدةولم تبدا السيناريو يجب عليك اطلاق سراح الرهينة

5. بالنسبه لحقيبة مخططات الاسلحة ، يحق لك تهديد الشخص فقط عند روؤيته يحمل الحقيبة ولا يحق لحامل الحقيبة المقاومة أبدا .

6. يجب ان يكون التهديد بشكل مباشر حيث لا يمكنك التهديد وانت بداخل المركبة .

7. يمنع اهانة الرهينه بأي شكل من الأشكال سواء بالاقوال والافعال 

8. يمنع منعا باتا كلبشة اي شخص قبل استسلامه لك ورفع يديه 

9. يحق للرهينة الهروب من المكان في حال وجود فرصه مثل عدم انتباه الخاطفين او ستغفالهم .

10. في حال تم تهديد المواطن وانصاع لاوامرك لا يحق لك قتله تحت اي ظرف كان ، في حال عدم الانصياع ومحاولة المقاومة يحق لك قتله 

11. يمنع قتل اي شخص لسبب تافه او لأجل أمر شخصي .

12. الحد الاقصى لطلب فدية تحرير رهينة واحده هي 1500$ ويكون التسليم يدا بيد.

13. لايحق للمجرمين قتل الرهينة اذا تم التعاون من قبله او من قبل الشرطة .

14. يجب عليك قبل بداية اي سرقة التخطيط و وضع هدف للسرقه و تدخل خارجي ان وجد  

15. يمنع منعا باتا الإعتداء على مفاوض الشرطة كما يمنع التفاوض على رهينة ليست في موقع الجريمة.

16. يمنع الاتفاق مع الرهينه .

17. يجب على المجرم الحفاظ على الرهينه وعدم قتله لاسباب شخصيه او بسبب ( تافه ) لابد ان يكون السبب مقنع ويستاهل القتل.

18. يمنع استدراج الشرطي أو الميكانيكي أو التاكسي مثال : ارسال طلب لهم ثم خطفهم.

19. حد افراد العصابة داخل السيرفر 15 عضو فقط 

20. يمنع تحالف العصابات ضد الشرطة او ضد عصابة اخرى .

21. يمنع الاعتداء على مفاوض الشرطة في السيناريو ويمنع الاعتداء على مفاوض المجرمين .

22. في حال تم استيقافك مروريا يمنع طلق النار 

23. يمنع تقليد ملابس العصابات

24. يمنع الخطف والتهديد في حال وجود مواطن او 2 من المدنيين او اكثر .

25. يمنع اهانة المخطوف ويجب التعامل معه بما يحدث ولايتم الضغط عليه او اهانته او استفزازه ويترتب على ذلك الباند .

26. لايسمح بإطلاق النار العشوائي او بغرض جذب العساكر.

27. يمنع الإجرام كالخطف والسرقات بمركبات المخصصة للوظائف كالتكسي والسطحات وغيرها.

28. يجب عليك ارتداء القناع فالسرقات تجنب  إدراجك في قائمه المطلوبين .

29. يمنع في حالة الاستيقاف المروري خطف العسكري

30. يمنع استعمال الهوم وقت الفايت .

31. يمنع افتعال فايت دون سبب وعقوبتها الباند النهائي.

32. يمنع عليك ك لاعب فالسيرفر المحاولة في تسبب اي عداوه بهدف الشخصنه او التلويت و القتل و استخدام الاسلحة راح يتم تبنيدك مباشره .. 
العداوه تأتي بعد عدة خلافات داخل الار بي اقلها 3 مواقف مع تصوير .. ايضا المناطق الآمنه اي منطقه فيها اثنين من المدنين و المواطنين على الاقل تعتبر منطقة امنه 
اي يمنع الخطف فيها وكذلك الاعتداء .

33. لا تعتبر الرهينه مخطوفه الا في حال تم تقيدها ويحق له الهروب في حال عدم انتباه الخاطفين

34. يمنع الاحتماء والاستفزاز وبيع الممنوعات في المناطق الامنه (كمثال شخص هددك يمنع عليك التوجه لاي منطقة امنه بأستثناء مركز الشرطة) 

35. يسمح بالتهديد واخذ الشنطه في حاله واحده ان ترى الشخص امامك وهو يأخذ الشنطه غير هذا لا يٌسمح بأخذها .

36. يمنع السرقة قبل الاعصار بـ ٢٠ دقيقة



# عدد الأشخاص بالسرقات 

Store Robbery - (1-4)
Houses Robbery - (3-6)
Jewlery Robbery - (3-7)
Fleeca Robbery - (4-6)
Union Robbery - (4-7)
Blaine  Robbery -  (5-11)
Pacific Robbery - (5-11)

\`\`\`

**`)
        .setColor(color)
        .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
     
     .setTimestamp()
    
  
   await interaction.reply({embeds:[embed],ephemeral:true});
   
    }else
    if (th === 'rr3') {
  
      let embed = new Discord.MessageEmbed()
      .setThumbnail(Thumbnail)
        .setDescription(`**
   
        \`\`\`cs
        # قوانين المطاعم و الورش
\`\`\`
\`\`\`md
1. احترام الموظفين اثناء عملهم.

2. يُمنع خطف او سرقة موظفين المطاعم و الورش ( داخل منطقة العمل فقط )

3. البيع فقط داخل المطاعم فقط.

4. يُمنع لبس ملابس الموظفين والاجرام.

5. يُمنع استغفال الموظف وتفير الملابس والرجوع للمطعم في خلال مدة قصيرة.
\`\`\`
**`)
        .setColor(color)
        .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
     
     .setTimestamp()
    
  
   await interaction.reply({embeds:[embed],ephemeral:true});
   
    }else
    if (th === 'rr5') {
  
      let embed = new Discord.MessageEmbed()
      .setThumbnail(Thumbnail)
        .setDescription(`**
   \`\`\`
   -[ Vorget Team  | فاكت تيم  ]-
\`\`\`

\`\`\`
# بسم الله الرحمن الرحيم
\`\`\`

        \`\`\`  
        # ألية التحذيرات والباندات 
\`\`\`
 


# بسم الله الرحمن الرحيم
Warn and Banned System 


1 - Warn ( Banned 6-12 h )

2 - <@&1352336733500608552> ( Banned 1 Day)

3 - <@&1352336735127732275> ( Banned 3 Days )

4 - <@&1352336736813973534> ( Banned 7 Days + Reactivate )

( باند نهائي ولك احقية بطلب فرصة عند مرور شهر من تاريخ الباند ) <@&1352336740886773813> - 5

\`\`\`
كم مدة التحذير وطريقة ازالته؟
\`\`\`

في حال مرور 30 يوم ينشال تحذير 1 <@&1352336733500608552> - 1

في حال مرور 30 يوم يتحول التحذير 2 الى تحذير 1 <@&1352336735127732275> - 2

في حال مرور 30 يوم يتحول التحذير 3 الى تحذير 2 <@&1352336736813973534> - 3

\`\`\`
: سيتم ازالة التحذير تلقائياً
\`\`\`
\`\`\`
 - هنالك حالات تقديريه لكل مخالفه بمعنى قد تصل المخالفات للباند النهائي دون الرجوع لتسلسل التحذيرات -  
\`\`\`
**`)
        .setColor(color)
        .setFooter({text:`Vorget Team  Server © All Rights Reserved`,iconURL:Thumbnail})
     
     .setTimestamp()
    
  
   await interaction.reply({embeds:[embed],ephemeral:true});
   
    }else
    if (th === 'rr4') {
  
      let embed = new Discord.MessageEmbed()
      .setDescription(`> ** جميع المناطق الآمنه الخاصه بالسيرفر**`)
        .setColor(color)
        .setThumbnail(Thumbnail)
      
        let row = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageSelectMenu()
            .setCustomId('selectrulesss')
            .setPlaceholder('Click Here')
            .addOptions(
              {
                label: 'مركز المدينة',
emoji: saave,
value: 'map1',
                 },{
                  label: 'مركز شرطه لوس سانتوس',
emoji: saave,
value: 'map2',
                   },{
                    label: 'المستشفى',
emoji: saave,
value: 'map3',
},{
label: 'معرض سيارات',
  emoji: saave,
  value: 'map4',
},{
label: 'التجميع',
    emoji: saave,
    value: 'map5',
},{
 label: 'حجز المركبات',
      emoji: saave,
      value: 'map6',
  },{
       label: 'السجن',
            emoji: saave,
            value: 'map9',
        },{
         label: 'مركز ساندي',
              emoji: saave,
              value: 'map10',
            },{
label: 'مركز بوليتو',
emoji: saave,
value: 'map12',
},{
label: 'ورشات تصليح  ',
emoji: saave,
value: 'map13',
                  },{
                   label: 'البنر',
emoji: saave,
value: 'map15',
                    },{
label: 'مصنع الادوات',
 emoji: saave,
 value: 'map16',
},{
label: 'Weapon Shop',
     emoji: saave,
     value: 'map18',
 },{
  label: 'الكازينو ومواقفه',
       emoji: saave,
       value: 'map19',
   }, 
                
            ),
        )
   
   await interaction.reply({embeds:[embed],components:[row],ephemeral:true});
   
    }


    })
  






    client.on("interactionCreate", async interaction => {
      if (!interaction.isSelectMenu()) return;
      if (!interaction.customId === "selectrulesss")return;
    const th = interaction.values[0]
    if (th === 'map1') {
    
      let embed = new Discord.MessageEmbed() 
     
      .setTitle(`مركز المدينة`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1059988734738706432/1060690756219703356/ed0b81ca54b4c137.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map2') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`مركز شرطه لوس سانتوس`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1059988734738706432/1060690808380076082/69eed02dbe089eb4_1.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map3') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`المستشفى`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1059988734738706432/1060690831733948476/48f4d9612151463a.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map4') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`معرض سيارات`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1059988734738706432/1060690846325952652/1_1.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map5') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`التجميع`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1059988734738706432/1060690870137004073/2_1.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map6') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`حجز المركبات`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1059988734738706432/1060690904157007902/c2b87da056608d3b.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map7') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`وظيفه سمك`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1059988734738706432/1060690941817651310/e549d37e8722370b.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map8') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`وظيفه تكسي`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1059988734738706432/1060690963212812308/a680913f41d3c1c9.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map9') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`السجن`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1059988734738706432/1060690984507277312/2_2.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map10') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`مركز ساندي`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1059988734738706432/1060691002920280145/5b5237ed791b2122.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map11') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`وظيفه المنجم`)         

      .setColor(color)
      .setImage(`https://media.discordapp.net/attachments/1059988734738706432/1060691025485647892/03cc0e22c3ae4e45.png?width=655&height=590`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map12') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`مركز بوليتو`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1048702858771578910/1110167203350847508/image.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }
    else  if (th === 'map13') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`ورشات التصليح `)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1048702858771578910/1110168136881279076/image.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
   let embed2 = new Discord.MessageEmbed()          
   .setColor(color)
   .setImage(`https://cdn.discordapp.com/attachments/1048702858771578910/1110169637771026463/image.png`)
  
    await interaction.reply({embeds:[embed,embed2],ephemeral:true});
    }else  if (th === 'map14') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`الصهر`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1059988734738706432/1060691127147184191/image.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map15') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`البنر`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1059988734738706432/1060691140711559188/image.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map16') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`مصنع الادوات`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1037752728924987413/1063706366700703816/tools2.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map17') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`الكوفي و مواقفه`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1043805222973227008/1095913884214366319/image.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map18') {
    
     
      let embed = new Discord.MessageEmbed()          
               .setTitle(`Weapon Shop`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/1051018840563257354/1136660299487911956/image.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else  if (th === 'map19') {
    
      
      let embed = new Discord.MessageEmbed()   
                .setTitle(`الكازينو ومواقفه`)         

      .setColor(color)
      .setImage(`https://cdn.discordapp.com/attachments/928353045165785119/1124426331321532476/image.png`)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }

  })







  
  client.on("messageCreate", message => { 
    if(message.content === "!gangmenu"){ 
      if (message.author.id !== `!rmenu`) return;
  
      message.delete()
  
        let embed = new Discord.MessageEmbed()
         .setAuthor({name:message.guild.name,iconURL:message.guild.iconURL()})

        .setDescription(` **
       > Third RP جميع القوانين التابعه للعصابات لسيرفر 
                **`)
  
               .setColor(color)
               .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
               .setImage(Image)
                .setThumbnail(Thumbnail)  
   
        let row = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageSelectMenu()
            .setCustomId('selectgang')
            .setPlaceholder('Click Here')
            .addOptions(
              {
                label: 'شروط تكوين عصابة',
                     emoji: gang,
                     value: 'gang1',
                 },{
                  label: 'قوانين الحروب والبخاخات',
                       emoji: gang,
                       value: 'gang2',
                   },{
                    label: 'قوانين العصابات',
                         emoji: gang,
                         value: 'gang3',
                     },{
                      label: 'شروط وضع البخاخ',
                           emoji: gang,
                           value: 'gang4',
                       }, 
                
            ),
        )
        message.channel.send({embeds:[embed],components:[row]})
  
      }
    })
  



    client.on("messageCreate", message => { 
      if(message.content === "!pmenu"){ 
        if (message.author.id !== `!rmenu`) return;
    
        message.delete()
    
          let embed = new Discord.MessageEmbed()
           .setAuthor({name:message.guild.name,iconURL:message.guild.iconURL()})

          .setDescription(` **
         > Third RP جميع القوانين التابعه للشرطة لسيرفر 
                  **`)
    
                 .setColor(color)
                 .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
                 .setImage(Image)
                  .setThumbnail(Thumbnail)  
     
          let row = new Discord.MessageActionRow()
          .addComponents(
              new Discord.MessageSelectMenu()
              .setCustomId('selectpolice')
              .setPlaceholder('Click Here')
              .addOptions(
                {
                  label: 'قوانين الشرطة',
                       emoji: "👮",
                       value: 'police1',
                   },{
                    label: 'الممنوعات',
                         emoji: "👮",
                         value: 'police2',
                     },{
                      label: 'تخص المواطن',
                           emoji: "👮",
                           value: 'police3',
                       },{
                        label: 'شروط الخروج الأمن',
                             emoji: "👮",
                             value: 'police4',
                         }
                  
              ),
          )
          message.channel.send({embeds:[embed],components:[row]})
    
        }
      })



    client.on("interactionCreate", async interaction => {
      if (!interaction.isSelectMenu()) return;
      if (!interaction.customId === "selectgang")return;
    const th = interaction.values[0]
    if (th === 'gang3') {
    
      let embed = new Discord.MessageEmbed()
    .setThumbnail(Thumbnail)
      .setDescription(`**

\`\`\`cs
# قوانين العصابات 
\`\`\`


\`\`\`md
1. يمنع التواصل الغير شرعي " Meta Gaming " .

2. ممنوع استخدام المركبة ك سلاح " VDM " .

3. ممنوع القتل العشوائي " RDM " .

4. يجب بناء كاركتر خاص فيك وتقمصه بشكل ممتاز بالاقوال والافعال .

5- يمنع اهانة الشخص المسقط بأي حال من الأحوال .

6. يمنع تقليد ملابس الشرطه والاسعاف .

7. يمنع الخروج عن الرول بلاي داخل السيرفر لأي سبب من الاسباب .

8. امر /ooc يستخدم للمشاكل الخارجه عن الاربي .

9. في حال اسقطت يحق لك التحدث عن الالم فقط ويمنع التحدث طبيعي .

10. يمنع استخدام القلتشات او الثغرات البرمجيه والهاك وعقوبتها باند نهائي .

11. لا يحق لك تحريك الجثه الا بغرض المساعده .

12. يمنع اي اتفاق خارج الرول بلاي .

13. يجب تشغيل برنامج التصوير مع الصوت اثناء اللعب ( 20د ) .

14. يمنع التدخل في سيناريو قائم .

15. الشخصنه ممنوعه منعا باتا بجميع انواعها .

16. يمنع على المسعفين التواجد في مكان طلق نار الا بعد التأكد ان المكان خالي .

17. ترابط الشخصيه الاولى مع الثانيه ممنوع .

18. ممنوع الكلام المشفر .

19. يمنع تعبئة البيانات في حال وجود المسعفين .

20. يمنع الخروج من السيرفر اثناء السيناريو

21. يمنع منعاً باتا لبس عدة الغوص خارج البحر .

22. يمنع منعاً باتاً ان يطلق السائق النار

23. يجب إحترام الجميع والتعامل معهم على مايقتضيه الواقع ويمنع إهانتهم أو إستفزازهم بطرق غير أخلاقية ويمنع الكلام الجنسي .

24.  يمنع القفز بالمركبة قفزات انتحاريه .

25. في حال تحللت يجب عليك نسيات المتسبب بموتك .

26. يجب عليك اخذ جميع المواقف الجدية بشكل جدي مثل: مواجهة عسكري او محامي او مسعف .

27. التعرف على الشخص يكون عن طريق الشكل ويمنع التعرف عليه من صوته .

28. يجب عليك ان تقدر حياتك والخوف على نفسك في حالة تم تهديدك وليس لديك الاستطاعة على المقاومة .
اي بمعنى ان تكون مسُلح وامامك 3 مسلحين
وايضا يمنع مقاومة السلاح الابيض في حال كنت اعزل

29. يمنع استخدام اي ملف يضر بيئة اللعب .

30. يمنع خطف او تعرّض المسعفين .

31. يمنع سرقة اغراض الشرطة او المسعفين .

32. يمنع التربص للموظفين الحكوميين  وانتظار الشخص عند  مقر الوظيفة او نقاط التوقف .

33. يمنع ازعاج موظفين المطاعم والورش والعساكر والمسفعين في اماكن العمل او التلفظ عليهم .

34. يمنع الاحتماء والاستفزاز وبيع الممنوعات او الاعلان عنها بالمناطق الآمنة ، ويحق استكمال السيناريو في حال الاحتماء بمناطق امنه الا مركز الشرطة  .

35. يمنع حمل اللاعب اثناء ركوب المركبة وايضا اثناء وجود اطلاق نار ( فايت ) .

36. في حال فقدان اربع اطارات من المركبة يمنع استكمال قيادتها

37. يمنع التعرف على الاشخاص من خلال اعطاء ايتم او الايدي منعا باتا ( الكذب على الشخص باسمك وعند اعطاءه ايتم يتم التعرف على الاسم ) 

38. يجب عليك اخذ جميع المواقف الجدية بشكل جدي مثل: مواجهة عسكري او محامي او مسعف .

\`\`\`

**`)
      .setColor(color)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  
  
    await interaction.reply({embeds:[embed],ephemeral:true});
    }else
    if (th === 'gang2') {
  
      let embed = new Discord.MessageEmbed()
      .setThumbnail(Thumbnail)
        .setDescription(`**
   
        \`\`\` md
        # قوانين الحروب والبخاخات 
\`\`\`
\`\`\`cs
# يجب عليك قياس وضعك بالحياة الواقعية عند الإجرام او كنت مخطوف، بالقوة او الخوف
\`\`\`

\`\`\`md
بمجرد انك تبخ في منطقه معينه راح تتكون بقعه خاصه لعصابتك

1. يجب على جميع افراد عصابتك ان يكونون مسجلين باللاب توب وفي حال تم رصد شخص ليس لديه رول بالدس او مهو مسجل باللاب توب راح يتم تحذير العصابه مباشره

2. نظام البخاخ يجب ان يكون اول بخاخ لك بالقرب من مقرك الرئيسي ( اقرب جدار للعلم في مقركم ) وتبدا من عنده التوسع بالبخاخ الخاص بك والتوسع يكون بشكل دائري مو تحاول انك تبش وتستحل
وتوسع المنطقه من مقرك الرئيس يعني تبخ بمحيط دايرتك ومن بعدها يتم توسيع الدايره
ويجب ان يكون البخاخ الاخر بالقرب من البخاخ الاول بحيث تكون الدائره متشابكه بمعنى انت بخيت في جنوب لوس ما تحط البخاخ الثاني عند الحديقه العامه او شمال لوس بحيث يكون تسلسل باختصار

3. في حال احتلالك على منطقة عصابه ( احتلالك على بخاخ) يجب ان يكون المهاجمين على المنطقه 6 والي يدافعون عن المنطقه 6 ويمنع التسبيق للعصابه الي جايه تدافع

4. يمنع عليك احتلال منطقه معينه لعصابه الا بالتفاوض مع العصابه الاخرى او تكون لها فايده لك ( ما تروح تحتلها بدون سبب )

5. في حال محاولة خطف بوت من بوتات العصابة الاخرى في المنطقة ( الي ترسبن بالقرب من السبراي ) يجب عليكم الالتزام بالعدد الخاطفين 6 والي يدافون 6

6. في حال حرب البخاخات التي بالقرب منك ( يحق لك التلويت ) للمدافع والمهاجم 

7. يسمح لك بسرقة البوت الان من كل عصابة مرتين فقط باليوم ويرجى التاكد من افراد عصابتك قبل محاولة سرقة البوت

8. حرب البوتات يحق للمدافع فقط التلويت , في حال خسرت في حماية بخاخ او فشلت في الهجوم على بخاخ لا تعود له الا بعد 3 ساعات له

9. يسمح بانك تسوي كونتست لبخاخ عصابه بعيده عنك بشروط وهي 

10. انك اولا كمهاجم لا يحق لك التلويت ولكن المدافعين يحق لهم تلويتك

11. ان لفل العصابه الي بتسمح بخاخها مقاربه للفلك بمعنى يكون مصلوح الفايت ومسح البخاخ هو انه تعطلهم 
ولا يجب عليك محاورة العصابه الاخرى
ومن يسوي سكراتش بدون وجود الشروط المذكوره راح ياخذ تحذير عليها 

12. في حال خويك تلوت بنص الفايت وقتلت الشخص الي لوته يسمح لك باخذ لوت خويك فقط اذا كان لديك علم في حال اخذت لوت غير لوت خويك تحمل ما يجيك

13. يمنع منعا باتا التوجه الى موقع فايت او الاقتراب منه او مساعده افراد عصابتك باي طريقه وانت عدد زائد (لا تقرب للمكااان نهائيا)

14. يمنع عليك في حال عصابه سوت لك كونتست تروح وتسوي كونتست لبخاخها يجب عليك ان تحمي بخاخك او تنسحب

15. يمنع استعمال البخاخ فوق المباني ( اماكن مرتفعه )


\`\`\`

**`)
        .setColor(color)
        .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
     
     .setTimestamp()
    
  
   await interaction.reply({embeds:[embed],ephemeral:true});
   
    }else
    if (th === 'gang1') {
  
      let embed = new Discord.MessageEmbed()
      .setThumbnail(Thumbnail)
        .setDescription(`**
   
        \`\`\`cs
        # شروط تكوين عصابة
\`\`\`
\`\`\`md
1. يتم تسجيل اسماء العصابات لدى مسؤول العصابات ويمنع ادخال اي عضو اخر او تغيير عضو بدون إذن المسؤول .

2. الحد الاقصى للعصابه 15 شخص.

3. اختيار موقع معين في حال لم تكن عصابه رسمية داخل السيرفر.

4. يتم توحيد لون معين لكلك عصابه بالنسبه للملابس والسيارات.

5. دفع اشتراك شهري بمبلغ رمزي لكل عصابه بالسيرفر عن طريق الموقع

\`\`\`
**`)
        .setColor(color)
        .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
     
     .setTimestamp()
    
  
   await interaction.reply({embeds:[embed],ephemeral:true});
   
    }else
    if (th === 'gang4') {
  
      let embed = new Discord.MessageEmbed()
      .setThumbnail(Thumbnail)
        .setDescription(`**
   
        \`\`\`cs
        # شروط وضع البخاخ
\`\`\`
\`\`\`md
1. اولا يجب عليك وضع البخاخ في مكان مناسب بمعنى ما تحطه فوق قزاز او تحطه في جدار عليه ملصقات او صور تخيل نفسك بالحقيقه قاعد تحاول تبخ

2.  يمنع انك تحط البخاخ في اماكن تحت الارض مثل الانفاق وما الى ذلك

3. يسمح بانك تحط البخاخات في اماكن عامه ولكن تحمل ما يجيك من قبل الشرطه

4. يجب عليك انك تبخ حولك وتحمي منطقك بعدها تبدا تتوسع وبصريح العباره ( ما يكون نظامك انك تبش )

5. اي بخاخ ليس مناسب او مكانه مب منطقي راح يتم حذفه بدون الرجوع اليك

\`\`\`
**`)
        .setColor(color)
        .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
     
     .setTimestamp()
    
  
   await interaction.reply({embeds:[embed],ephemeral:true});
   
    }
  
  
  
  })
  













  client.on("interactionCreate", async interaction => {
    if (!interaction.isSelectMenu()) return;
    if (!interaction.customId === "selectpolice")return;
  const th = interaction.values[0]
  if (th === 'police1') {
  
    let embed = new Discord.MessageEmbed()
  .setThumbnail(Thumbnail)
    .setDescription(`**

\`\`\`cs
# قوانين الشرطة 
\`\`\`


\`\`\`md
◈[1] عدم التسلط على المواطنين و الرتب الأقل منك و الاحترام المتبادل واجب

◈[2] الجدية في العمل وعدم أخذ الوظيفة على محمل كوميدي و يجب عليك تقمص شخصية العسكري لابعد حد بالتصرفات و الاقوال

◈[3] الالتزام بالملابس والمركبات والاسلحة الخاصة برتبتك و مخالفة ذلك ستحاسب عليه من قبل الشؤون الداخلية

◈[4] يمنع التجارة او بيع او اعطاء معدات الشرطة للمواطنين أو المسعفين (باند نهائي)

◈[5] عدم استخدام او اخذ سيارات المواطنين بسبب او بدون بسبب في حال احتجت لسيارة تواصل مع زملائك عن طريق الردايو و طلب وحدة نقل 

◈[6] عدم اظهار السلاح الناري او التيزر الا لسبب ولا يكون سبب سخيف  بمعنى لا يرفع الا فالحالات القصوى فقط كما يمنع رفع أي سلاح ناري في المستشفى وتكتفي بالتيزر فقط

◈[7] لا يحق لك كلبشة شخص بمخالفة مرورية أو الذهاب به الى التحقيق الا اذا كان الشخص غير متعاون

◈[8] لا يحق لك ارسال الشخص السجن بدون دلائل على جريمته

◈[9] قبل ارسال الشخص الي السجن يجب تفتيشه و اخذ جميع الأدوات الاجرامية التي يحملها ووضعها في خزنة الأدلة و فك الكلبشه عنه و ارساله للسجن

◈[10] عدم استخدام الراديو الا للتبليغ و التعامل مع الراديو باحترافية قصوى و عدم الخروج عن الرول بلاي فالراديو ابدا ابدا والالتزام بالبروتوكلات العسكرية في التحدث بالراديو

◈[11] في حال المطاردة يجب عليك عدم الصدم و الحفاظ على حياتك و ترك مسافة بينك و بين الهارب بسيطة لتجنب الصدم

◈[12] في حال المطاردة يمنع طلق النار الا بطلب اذن من مركز العمليات في الراديو مع وصف للحالة التي تطاردها و تاخذ الاذن منه و الحالة الوحيدة التي تسمح لك فيها طلق النار بدون اذن اذا بادر الهارب بطلق النار او شكل خطر على حياة العساكر بمثل اخراج السلاح الناري لمدة تتجاوز 5 ثواني وتكون تقديرية ويتحملها العسكري ومن اذن له 

◈[13] يجب تلبيت جميع مطالب الخاطفين الغير التعجيزية ولا تقلل من هيبة الشرطة ولا يسمح لك باتخاذ اي اجراء الا بعد مراجعة مسؤول الحالة

◈[14] ضبط النفس وعدم الشتم والتهديد بالسجن او التهديد بأي صلاحية موكلة لك ويجب عليك ابعاد المشاكل الشخصية

◈[15] ممنوع منعا باتاّ عصيان اوامر الرتب العليا 

◈[16] يمنع منعاً باتاً حمل السلاح الثقيل ويتم وضعه في مركبتك ويمنع استخراجه الا في حال تم استخراج سلاح ثقيل من قبل احد المجرمين مع اخذ الاذن من مسؤول الحالة

◈[17] يمنع منعًا باتًا حجز أي مركبة بالمدة وتكتفي فقط بالمبالغ المالية - يُستثنى من ذلك السيرجنت فمافوق ، وفي حال وصلك أمر من احد السيرجنت يجب عليك كتابة إسمه في الرسالة واضافتها MDT 
\`\`\`
\`\`\`cs
◈[القوانين قابلة للتغير او التعديل]◈
\`\`\`
**`)
    .setColor(color)
    .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
 
 .setTimestamp()


  await interaction.reply({embeds:[embed],ephemeral:true});
  }else
  if (th === 'police2') {

    let embed = new Discord.MessageEmbed()
    .setThumbnail(Thumbnail)
      .setDescription(`**
   
\`\`\`cs
# الممنوعات 
\`\`\`

- الممنوعات التي يحق لك مصادرتها : 

\`\`\`md
◈[1] جميع مايتم الحصول عليه من عمليات السرقة (المسروقات).

◈[2] الأسلحة الغير مرخصة  .

◈[3] الأسلحة البيضاء و الكلبشة و الحبوب المنومة  فقط في حال تم القبض عليك بعمل اجرامي  .

◈[4] الكلبشة و الحبوب المنومة في حال تم القبض عليك بعمل اجرامي  .

◈[5] الحبوب المخدرة و المواد الكيميائية الممنوعه   .

◈[6] معدات السرقات مثل الدريل و القواطع و فاتح الأقفال في حال كان تبرير حملها غير مقنع    .

◈[7] الأموال القذرة     .

\`\`\`
\`\`\`cs
◈[القوانين قابلة للتغير او التعديل]◈
\`\`\`

**`)
      .setColor(color)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  

 await interaction.reply({embeds:[embed],ephemeral:true});
 
  }else
  if (th === 'police3') {

    let embed = new Discord.MessageEmbed()
    .setThumbnail(Thumbnail)
      .setDescription(`**
        
\`\`\`cs
# تخص المواطن 
\`\`\`


\`\`\`md
◈[1] تقدير موقفك في التفاوض و احترام المفاوض و عدم التعرض له او خطفه او اهانته   .

◈[2] تقدير موقفك كشخص تم القبض عليك بالزنزانات او غرف التحقيق   .

◈[3] يحق للعسكري تفتيشك بكل وقت في حال انه اشتباه بك او شك فيك     .

◈[4] يمنع خطف العسكري في الحالات المرورية  او استدراجه   .

◈[5] يمنع سرقة معدات العسكري    .

◈[6] يحق لك طلب محامي قبل اعترافك للعسكري و تتحمل تكاليف توكيله     .

◈[7]  يجب التأكد من عدد العسكر المتوفر للسرقة قبل البدأ      .

◈[8] في حال اعتراضك  على مخالفة او قضية يحق لك رفعها و التوجه للقضاء      .

◈[9] في حال اعترافك بالجريمة  كاملة تحصل على 25 بالمية تخفيض في المحكومية المدة والمخالفة     .

◈[10] يمنع التعرض للعسكري او الأستهزاء به بدون سبب مقنع     .

◈[11] في حال توجة المجرم لموقع أحتمالية طلق النار فيه عالية جداً مثل ( المترو و غيره من المواقع المشبوهه والتي يكثر فيها طلق النار ) وقام بأخراج سلاحه يتم أسقاطه بشكل مباشر    .
\`\`\`
\`\`\`cs
◈[القوانين قابلة للتغير او التعديل]◈
\`\`\`
**`)
      .setColor(color)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  

 await interaction.reply({embeds:[embed],ephemeral:true});
 
  }else
  if (th === 'police4') {

    let embed = new Discord.MessageEmbed()
    .setThumbnail(Thumbnail)
      .setDescription(`**
 
      \`\`\`cs
      # شروط الخروج الأمن
\`\`\`
- شروط الخروج الامن , وفي حال مخالفتها يفشل الخروج الامن , وهي

\`\`\`md
◈[1]  دخول الورشة او تعديل المركبة بأي شكل من الاشكال.

◈[2]  التدخل الخارجي

◈[3]  التوجه للبحر

◈[4]  رفع السلاح النااري على العساكر بشكل صريح وواضح

◈[5]  تعريض حياة المواطنين بشكل متعمد وواضح ومتكرر

◈[6]  عدم ادخال سلاحك بعد مرور 5 ثواني من نزولك من المركبة و هروبك على الاقدام (يتم طلق النار عليك بشكل فوري)

◈[7] في حال  ادخال سلاح واخراجه اكثر من مره يتم اطلاق نار عليك مباشره

◈[8]  مرور 10 دقائق على وقت المطاردة

◈[9] في حال لديك أي مركبة تستطيع صعود أي رصيف, لديك رصيف واحد فقط لتجاوزة . وفي حال تجاوزه يفشل الخروج الامن عالمركبة فقط

\`\`\`

- شروط الهروب الجوي :

\`\`\`md
◈[1]  عدم الاقتراب من المباني .

◈[2]  تعريض حياة الموطنين للخطر .

◈[3]  الطيران فوق المناطق الحكومية و العسكرية .

◈[4]  رفع السلاح بشكل صريح و واضح من المروحية .

◈[5]  التدخل الخارجي .

◈[6]  الصدم المتعمد لمروحيات الشرطة .

◈[7] أقصى أرتفاع 800 قدم

◈[8] بعد مرور المدة المحددة او مخالفة شروط الخروج الأمن يتم تعطيل المركبة الجويه بعد تنبيه من يقودها

\`\`\`

\`\`\`cs
◈[القوانين قابلة للتغير او التعديل]◈
\`\`\`
**`)
      .setColor(color)
      .setFooter({text:`Vorget Team `,iconURL:Thumbnail})
   
   .setTimestamp()
  

 await interaction.reply({embeds:[embed],ephemeral:true});
 
  }



})
