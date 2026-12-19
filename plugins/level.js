const { cmd } = require('../command');
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../data/level.json');

function loadDB() {
    try {
        if (!fs.existsSync(DB_PATH)) {
            fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
            fs.writeFileSync(DB_PATH, JSON.stringify({}, null, 2));
        }
        return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
    } catch (e) {
        return {};
    }
}

function saveDB(db) {
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

function getLevel(xp) {
    return Math.floor(xp / 100) + 1;
}

// Harisama message ekata XP denna
cmd({
    pattern: "level",
    desc: "Oyage level eka balanna",
    category: "general",
    filename: __filename
}, async (conn, mek, m, { from, sender, reply }) => {
    try {
        const db = loadDB();
        const userId = sender || m.sender;
        if (!db[userId]) db[userId] = { xp: 0, name: m.pushName || 'User' };

        const xp = db[userId].xp;
        const lvl = getLevel(xp);

        await conn.sendMessage(from, {
            text: `*LEVEL SYSTEM* ⭐

> 👤 User: ${db[userId].name}
> 🎯 Level: ${lvl}
> ✨ XP: ${xp} / ${(lvl * 100)}
> 📈 Next level walata thawa ${lvl * 100 - xp} XP ona!`
        }, { quoted: mek });
    } catch (e) {
        console.log(e);
        reply("Level fail una ban! " + e.message);
    }
});

cmd({
    pattern: "leaderboard",
    desc: "Top usersla balanna",
    category: "general",
    filename: __filename
}, async (conn, mek, m, { from, reply }) => {
    try {
        const db = loadDB();
        const sorted = Object.values(db).sort((a, b) => b.xp - a.xp).slice(0, 10);
        if (!sorted.length) return reply("Thama kawruwath na ban! Chat karanna XP ganna!");

        let txt = `*TOP 10 USERS* 🏆\n\n`;
        sorted.forEach((u, i) => {
            txt += `${i + 1}. ${u.name} - Lv ${getLevel(u.xp)} (${u.xp} XP)\n`;
        });

        await conn.sendMessage(from, { text: txt }, { quoted: mek });
    } catch (e) {
        reply("Leaderboard fail una ban! " + e.message);
    }
});

// Auto XP - Harisama message ekata +5 XP
cmd({
    on: "body"
}, async (conn, mek, m, { from, sender }) => {
    try {
        const userId = sender || m.sender;
        if (!userId || userId.endsWith('@g.us')) return;
        const db = loadDB();
        if (!db[userId]) db[userId] = { xp: 0, name: m.pushName || 'User' };
        db[userId].xp += 5;
        db[userId].name = m.pushName || db[userId].name;
        saveDB(db);
    } catch (e) {}
});
