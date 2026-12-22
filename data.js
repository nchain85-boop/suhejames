// The couple, the day, the guest list and every word on the site. All invented.
const DAY = '2027-06-19';
const PLAN = [
  { t: '11:00', zh: '敬茶', en: 'Tea ceremony', d: ['两家人和长辈。我们跪下敬茶，说声谢谢。', 'Family and elders. We kneel, pour tea and say thank you.'] },
  { t: '14:00', zh: '仪式', en: 'Ceremony', d: ['在玻璃温室里。请在 13:45 前入座。', 'In the glasshouse. Please be seated by 13:45.'] },
  { t: '15:00', zh: '草坪酒会', en: 'Drinks on the lawn', d: ['拍照、聊天、吃点小点心。', 'Photographs, a chat and something small to eat.'] },
  { t: '16:30', zh: '晚宴', en: 'Dinner', d: ['三张长桌，两种语言的致辞，都不长。', 'Three long tables, and speeches in two languages. Both short.'] },
  { t: '19:30', zh: '跳舞', en: 'Dancing', d: ['乐队先来，舅舅的歌单在后。', 'The band first, then our uncle\u2019s playlist.'] },
  { t: '23:00', zh: '末班车', en: 'Last coach', d: ['从大门口开往车站和旅馆。', 'From the front gate to the station and the inn.'] }
];
const MEALS = { fish: { zh: '香煎鲈鱼', en: 'Sea bass' }, beef: { zh: '慢炖牛肉', en: 'Slow-cooked beef' }, veg: { zh: '蘑菇酥皮（纯素）', en: 'Mushroom pie (vegan)' } };
const WAYS = {
  train: { zh: '火车', en: 'By train', d: ['坐到蕨谷站，出站就能看到接送巴士，12:30 和 13:15 各一班，十分钟到。', 'Get off at Fernhollow. Our coach waits outside at 12:30 and 13:15, and takes ten minutes.'] },
  car: { zh: '开车', en: 'By car', d: ['从 B 路进村，过了桥右转。草地上可以停车，过夜也行。', 'Come into the village, cross the bridge and turn right. Park on the meadow, overnight if you like.'] },
  walk: { zh: '住旅馆', en: 'From the inn', d: ['从桥边旅馆沿河走十五分钟。穿平底鞋，高跟鞋放包里。', 'Fifteen minutes along the river from the Bridge Inn. Wear flat shoes and carry the good ones.'] }
};
const QA = [
  [['敬茶是什么？', '新人给长辈敬茶，长辈喝一口，送上祝福，常常还有红包。英国的客人不用准备什么，来看就好。'], ['What is a tea ceremony?', 'We serve tea to our elders. They take a sip and wish us well, often with a red envelope. Guests don\u2019t need to bring or do anything.']],
  [['要送礼物吗？', '你们能来就够了。想送红包或者礼物都可以，仪式后交给伴郎伴娘。'], ['Should we bring a present?', 'Having you there is enough. If you\u2019d like to give a card, a gift or a red envelope, hand it to the wedding party after the ceremony.']],
  [['穿什么？', '夏天的正装，颜色随意。按两边的习惯，请不要穿全白或者大红。'], ['What should we wear?', 'Summer smart, in any colour except all white or bright red. One is for a British bride and the other for a Chinese one.']],
  [['可以带孩子吗？', '可以。回复的时候告诉我们年龄，我们准备儿童餐和椅子。'], ['Are children welcome?', 'Yes. Tell us their ages when you reply and we\u2019ll sort out food and chairs.']]
];
const n = (zh, en) => ({ zh, en });
// go: true, false or null (no reply yet)
const HOMES = [
  { id: 'lan', name: n('兰姨一家', 'Aunt Lan and family'), side: 0, people: [n('苏兰', 'Su Lan'), n('陈国栋', 'Chen Guodong'), n('陈一诺', 'Chen Yinuo')] },
  { id: 'whitlock', name: n('惠特洛克夫妇', 'Mum and Dad Whitlock'), side: 1, go: ['beef', 'fish'], coach: false, msg: n('我们已经在练习用筷子了。', 'We\u2019ve been practising with chopsticks.'), people: [n('玛格丽特', 'Margaret Whitlock'), n('休', 'Hugh Whitlock')] },
  { id: 'parents', name: n('爸爸妈妈', 'Mum and Dad Su'), side: 0, go: ['fish', 'beef'], coach: false, msg: n('终于等到这一天。', 'We\u2019ve waited a long time for this day.'), people: [n('周敏', 'Zhou Min'), n('苏建平', 'Su Jianping')] },
  { id: 'priya', name: n('普丽娅和汤姆', 'Priya and Tom'), side: 1, go: ['veg', 'beef'], need: [n('对坚果过敏', 'Nut allergy'), ''], coach: true, msg: n('舞池见！', 'See you on the dance floor!'), people: [n('普丽娅', 'Priya Nair'), n('汤姆', 'Tom Askew')] },
  { id: 'xiaoyu', name: n('小雨', 'Xiaoyu'), side: 0, go: ['fish'], coach: true, msg: n('机票买好了，哭的纸巾也带上了。', 'Flights booked. Tissues packed.'), people: [n('林小雨', 'Lin Xiaoyu')] },
  { id: 'gran', name: n('奶奶', 'Granny Bea'), side: 1, go: ['fish'], need: [n('请准备软一点的食物', 'Soft food, please')], coach: false, msg: n('帽子选好了。', 'I have chosen the hat.'), people: [n('比阿特丽斯', 'Beatrice Whitlock')] },
  { id: 'uni', name: n('大学室友', 'University flatmates'), side: 0, go: ['veg', 'beef', null], coach: true, msg: n('四年泡面之交。', 'Four years of instant noodles led to this.'), people: [n('何佳', 'He Jia'), n('马骏', 'Ma Jun'), n('唐可', 'Tang Ke')] },
  { id: 'ellis', name: n('埃利斯一家', 'The Ellis family'), side: 1, go: ['beef', 'veg', 'fish', 'fish'], coach: false, msg: n('', ''), people: [n('萨姆', 'Sam Ellis'), n('乔', 'Jo Ellis'), n('艾薇', 'Ivy Ellis (7)'), n('奥托', 'Otto Ellis (4)')] },
  { id: 'uncle', name: n('舅舅', 'Uncle Wen'), side: 0, go: ['beef'], coach: true, msg: n('歌单准备好了，三个小时。', 'The playlist is ready. It\u2019s three hours long.'), people: [n('周文', 'Zhou Wen')] },
  { id: 'work', name: n('詹姆斯的同事', 'James\u2019s colleagues'), side: 1, people: [n('尼克', 'Nick Adeyemi'), n('海伦', 'Helen Roe')] }
];
const TABLES = [n('河桌', 'River table'), n('花园桌', 'Garden table'), n('温室桌', 'Glasshouse table')], SEATS = 8;
const T = {
  title: ['苏禾和 James 的婚礼', 'Su He and James are getting married'], concept: ['概念作品：新人、宾客和地点都是虚构的，回复只存在这台设备上。', 'Concept work: the couple, guests and places are invented. Replies stay on this device.'], skip: ['跳到正文', 'Skip to the content'], lang: ['English', '中文'], plan: ['新人后台', 'Couple\u2019s page'], back: ['回到请柬', 'Back to the invitation'],
  dear: ['{x}：', 'Dear {x},'], ask: ['我们要结婚了，想请你来。', 'we\u2019re getting married, and we\u2019d love you to be there.'], and: ['和', 'and'], when: ['2027 年 6 月 19 日，星期六', 'Saturday 19 June 2027'], where: ['蕨谷村，老玻璃温室', 'The Old Glasshouse, Fernhollow'], reply: ['回复我们', 'Reply'], cal: ['加到日历', 'Add to calendar'], left: ['还有 {n} 天', '{n} days to go'], today: ['就是今天！', 'It\u2019s today!'], past: ['谢谢你们来过。', 'Thank you for coming.'],
  dayT: ['那一天', 'The day'], thread: ['中国有个说法：要相遇的两个人，早就被一根红线系在一起。', 'There\u2019s a Chinese saying that two people who are meant to meet are already tied together by a red thread.'],
  wayT: ['怎么来', 'Getting there'], map: ['蕨谷村示意图：车站在左上，旅馆在右下，温室在中间偏右', 'Sketch map of Fernhollow, with the station top left, the inn bottom right and the glasshouse right of centre'], station: ['蕨谷站', 'Fernhollow station'], inn: ['桥边旅馆', 'The Bridge Inn'], glass: ['玻璃温室', 'The Glasshouse'], river: ['小河', 'river'], road: ['进村的路', 'main road'],
  repT: ['你会来吗？', 'Will you come?'], repP: ['请在 5 月 1 日前回复。之后想改，也可以回到这里。', 'Please reply by 1 May. You can come back and change it.'], who: ['你是哪一家？', 'Which invitation is yours?'], yes: ['会来', 'Coming'], no: ['来不了', 'Can\u2019t come'], meal: ['{x}的晚餐', 'Dinner for {x}'], need: ['忌口或过敏', 'Allergies or dietary needs'], coach: ['需要坐接送巴士', 'We\u2019d like seats on the coach'], msg: ['给我们写句话（可不填）', 'A message for us (optional)'], tie: ['系上我们的线', 'Tie our thread'], again: ['更新回复', 'Update our reply'], miss: ['请告诉我们{x}会不会来。', 'Tell us whether {x} is coming.'], missMeal: ['请给{x}选一份晚餐。', 'Choose a dinner for {x}.'], knotY: ['系好了，六月见！', 'It\u2019s tied. See you in June!'], knotN: ['收到了。我们会想你们的。', 'Thank you for telling us. We\u2019ll miss you.'],
  lineT: ['线上的人', 'On the thread'], lineP: ['已经有 {n} 位系上了。', '{n} people have tied on so far.'], qaT: ['你可能想问', 'You may be wondering'],
  pT: ['新人后台', 'Couple\u2019s page'], pP: ['谁来、吃什么、坐哪里，都在这里。名单是示例。', 'Who\u2019s coming, what they\u2019re eating and where they\u2019ll sit. The guest list is sample data.'], sY: ['会来', 'Coming'], sN: ['来不了', 'Can\u2019t come'], sW: ['还没回复', 'No reply yet'], sC: ['坐巴士', 'On the coach'], meals: ['给厨房的数字', 'Numbers for the kitchen'], needs: ['忌口', 'Dietary needs'], none: ['没有', 'None'],
  seatT: ['座位', 'Seating'], seatP: ['点一位客人，再点一个座位。点已经坐下的人可以换位。', 'Choose a guest, then a seat. Choose someone already seated to move them.'], unseated: ['还没安排', 'Not seated yet'], allIn: ['都坐好了。', 'Everyone has a seat.'], auto: ['自动排座', 'Seat everyone'], empty: ['空位', 'Empty seat'], seat: ['{t}，{n} 号', '{t}, seat {n}'], unseat: ['移出座位', 'Take off the table'], picked: ['已选{x}，现在点一个座位。', '{x} chosen. Now choose a seat.'], full: ['座位不够，还差 {n} 个。', 'There aren\u2019t enough seats. You need {n} more.'],
  listT: ['请柬', 'Invitations'], copy: ['复制链接', 'Copy link'], open: ['打开', 'Open'], copied: ['链接已复制。', 'Link copied.'], copyNo: ['没法复制，请打开请柬后复制网址。', 'Couldn\u2019t copy it. Open the invitation and copy its address instead.'], csv: ['下载名单', 'Download the list'], reset: ['重置演示', 'Reset the demo'], credit: ['概念作品，由 Tidewright 设计和开发。', 'Concept site designed and built by Tidewright.'], guest: ['客人', 'Guest'], table: ['座位', 'Seat'], status: ['回复', 'Reply'], mealH: ['晚餐', 'Dinner'], home: ['请柬', 'Invitation']
};
