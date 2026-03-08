/*CMD
  command: /sun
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

// 🔐 Admin Setup Command

let admin = 6404295823 // replace with your Telegram ID

if(user.telegramid != admin){
  Bot.sendMessage("❌ You are not allowed to run this command.");
  return
}

// Enable referral system
Bot.setProperty("ref_system", "on", "string")

// Set logs channel (replace with your channel ID)
Bot.setProperty("logsChannel", -1001234567890, "integer")

Bot.sendMessage(
"✅ *Bot Setup Completed!*\n\n"+
"🔹 Referral System: ON\n"+
"🔹 Logs Channel Set Successfully",
{is_reply: true, parse_mode: "Markdown"}
)
