// 🎮 LEVEL SYSTEM - Only 1 Group - ESM
let xp = {};
let level = {};
const TARGET_GROUP = '120363413986060475@g.us';

let handler = async (m, { sock, command }) => {
  const chat = m.chat;
  const sender = m.sender;

  if (command === 'gid') {
    return sock.sendMessage(chat, { text: `🆔 Group ID:\n${chat}` });
  }

  if (command === 'level') {
    if (chat !== TARGET_GROUP) return sock.sendMessage(chat, { text: `❌ Me group eke level system na ban! 😅` });
    if (!level[chat] || !level[chat][sender]) {
      return sock.sendMessage(chat, { text: `❌ Oya thama level 1 ban!\nGroup eke msg karanna! 😎` });
    }
    let lvl = level[chat][sender];
    let myxp = xp[chat][sender];
    let need = lvl * 100;
    let percent = Math.floor((myxp / need) * 100);
    await sock.sendMessage(chat, {
      text: `🏆 *OYAAGE LEVEL* 🏆\n\n@${sender.split('@')[0]}\n\n⭐ Level: *${lvl}*\n🔥 XP: *${myxp} / ${need}*\n📊 *${percent}%* giya!\n\nThawa msg karoth level up! 🚀`,
      mentions: [sender]
    });
  }

  if (command === 'top') {
    if (chat !== TARGET_GROUP) return sock.sendMessage(chat, { text: `❌ Me group eke top na ban! 😅` });
    if (!level[chat] || Object.keys(level[chat]).length === 0) {
      return sock.sendMessage(chat, { text: `❌ Thama kawruth na ban!\nGroup eke msg karanna! 😎` });
    }
    let list = `🏆 *TOP LEVEL* 🏆\n\n`;
    const sorted = Object.entries(level[chat]).sort((a, b) => b[1] - a[1]);
    sorted.forEach(([user, lvl], i) => {
      list += `${i + 1}. @${user.split('@')[0]} - *Level ${lvl}* 🔥\n`;
    });
    await sock.sendMessage(chat, { text: list, mentions: sorted.map(s => s[0]) });
  }
};

handler.before = async (m) => {
  try {
    if (!m.isGroup) return;
    if (m.chat !== TARGET_GROUP) return;
    const chat = m.chat;
    const sender = m.sender;
    if (!xp[chat]) xp[chat] = {};
    if (!level[chat]) level[chat] = {};
    if (!xp[chat][sender]) xp[chat][sender] = 0;
    if (!level[chat][sender]) level[chat][sender] = 1;

    xp[chat][sender] += Math.floor(Math.random() * 3) + 1;

    let need = level[chat][sender] * 100;
    if (xp[chat][sender] >= need) {
      level[chat][sender]++;
      await m.sock.sendMessage(chat, {
        text: `🎉 *LEVEL UP!* @${sender.split('@')[0]} 😍🔥\n\nOya dan *Level ${level[chat][sender]}* ta giya!\n\nKawda oyawa pawanne? 😎`,
        mentions: [sender]
      });
    }
  } catch (e) {}
};

handler.command = ['level', 'top', 'gid'];
handler.tags = ['game'];
handler.help = ['level', 'top'];

export default handler;
