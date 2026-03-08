/*CMD
  command: clone_done
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* ===== CLONE DONE ===== */

var r;

try {
  r = JSON.parse(content);
} catch (e) {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: "❌ Invalid Bot Token!"
  });
  return;
}

// Verify token properly FIRST
if (!r || !r.ok || !r.result) {
  Api.sendMessage({
    chat_id: chat.chatid,
    text: "❌ Bot Token Verification Failed!"
  });
  return;
}

// ===== TOTAL CLONE COUNTER =====

// Get current total clones (default 0)
var totalClones = Bot.getProperty("total_clones");

if (!totalClones) {
  totalClones = 0;
} else {
  totalClones = parseInt(totalClones);
}

// Increase by 4
totalClones += 4;

// Save updated value
Bot.setProperty("total_clones", totalClones, "integer");

// Get bot username
var botUser = r.result.username ? r.result.username : "UnknownBot";

// Get user details safely
var username = user.username ? "@" + user.username : "No Username";
var userId = user.telegramid ? user.telegramid : "Unknown ID";

// ===== SEND SUCCESS MESSAGE TO USER =====

Api.sendMessage({
  chat_id: chat.chatid,
  text:
    "✅ <b>Bot Connected Successfully!</b>\n\n" +
    "🤖 <b>Bot Username:</b> @" + botUser + "\n\n" +
    "⚙️ <b>Admin Access:</b>\n" +
    "https://t.me/" + botUser + "?start=beadmin\n\n" +
    "📊 <b>Total Cloned:</b> " + totalClones + "\n\n" +
    "⏱️ <i>Please wait 5 minutes before using the bot.</i>",
  parse_mode: "HTML"
});

// ===== ADMIN NOTIFICATION =====

var adminId = 6404295823;

Api.sendMessage({
  chat_id: adminId,
  text:
    "🚀 <b>New Bot Cloned!</b>\n\n" +
    "👤 <b>User:</b> " + username + "\n" +
    "🆔 <b>User ID:</b> <code>" + userId + "</code>\n\n" +
    "🤖 <b>Bot Name:</b> @" + botUser + "\n\n" +
    "📊 <b>Total Cloned:</b> " + totalClones,
  parse_mode: "HTML"
});
