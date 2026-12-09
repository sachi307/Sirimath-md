import fs from 'fs';
import os from 'os';

export default {
  pattern: 'alive',
  desc: 'Bot Alive Check',
  react: '👋',

  async execute(m, { conn }) {

    // ===== ඔයාගේ Template එක - Default එක =====
    let defaultAlive = `╭━━━〔 ✨ $botname 〕━━━⊷
┃
┃ 👋 Hey $user! I'm Alive!
┃
┃ 🤖 Bot Name : $botname
┃ 👑 Owner : $owner
┃ ⚡ Status : $status
┃ ⏰ Uptime : $uptime
┃ 🚀 Speed : $ping
┃
┣━━━〔 📊 STATISTICS 〕━━━⊷
┃
┃ 👥 Total Users : $users
┃ 💬 Total Chats : $chats
┃ 👨‍👩‍👧‍👦 Groups : $groups
┃ 📩 Messages : $messages
┃
┣━━━〔 💻 SYSTEM INFO 〕━━━⊷
┃
┃ 💾 RAM Usage : $ram
┃ 🖥️ Platform : $platform
┃ 🌐 Mode : $mode
┃ 📅 Date : $date
┃ 🕒 Time : $time
┃
╰━━━━━━━━━━━━━━━━━━⊷
❤️ Powered By $owner
✨ $pp`;

    let aliveText = defaultAlive;
    let aliveImage = null;

    // ===== .setalive එකෙන් Set කරපු එක තියෙනවනම් ඒක ගන්නවා =====
    try {
      if (fs.existsSync('./alive.json')) {
        let data = JSON.parse(fs.readFileSync('./alive.json'));
        if (data.text) aliveText = data.text;
        if (data.image) aliveImage = Buffer.from(data.image.data);
      }
    } catch (e) {}

    // ===== $ Variables හදන තැන =====
    let start = Date.now();
    let uptimeSec = process.uptime();
    let h = Math.floor(uptimeSec / 3600);
    let min = Math.floor((uptimeSec % 3600) / 60);
    let s = Math.floor(uptimeSec % 60);

    let now = new Date();
    let dateStr = now.toLocaleDateString('en-GB');
    let timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    let ram = (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2) + " MB";
    let ping = (Date.now() - start) + "ms";

    // Profile Pic ගන්නවා - $pp එකට
    let ppUrl = "https://i.imgur.com/2nCt3Sb.jpg";
    try {
      ppUrl = await conn.profilePictureUrl(m.sender, 'image');
    } catch {}

    // ===== Replace All $ Variables =====
    aliveText = aliveText
      .replaceAll('$botname', 'Sirimath-MD')
      .replaceAll('$user', m.pushName || 'User')
      .replaceAll('$owner', 'Sachintha Gayan')
      .replaceAll('$status', 'Online ✅')
      .replaceAll('$uptime', `${h}h ${min}m ${s}s`)
      .replaceAll('$ping', ping)
      .replaceAll('$users', '150+')
      .replaceAll('$chats', '50+')
      .replaceAll('$groups', '20+')
      .replaceAll('$messages', '1000+')
      .replaceAll('$ram', ram)
      .replaceAll('$platform', os.platform())
      .replaceAll('$mode', 'Public')
      .replaceAll('$date', dateStr)
      .replaceAll('$time', timeStr)
      .replaceAll('$pp', '');

    // ===== Message එක යවනවා =====
    try {
      if (aliveImage) {
        await conn.sendMessage(m.chat, { image: aliveImage, caption: aliveText }, { quoted: m });
      } else {
        await conn.sendMessage(m.chat, { image: { url: ppUrl }, caption: aliveText }, { quoted: m });
      }
    } catch (e) {
      await conn.sendMessage(m.chat, { text: aliveText }, { quoted: m });
    }
  }
};
