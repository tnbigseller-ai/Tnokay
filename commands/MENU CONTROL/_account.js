/*CMD
  command: /account
  help: 
  need_reply: false
  auto_retry_time: 
  folder: MENU CONTROL

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 👤 account
  group: 
CMD*/

let balance = Libs.ResourcesLib.userRes("balance").value()

let ref = Libs.ResourcesLib.userRes("referrals").value()

let lang = User.getProperty("language") || "English"

let msg =
"╭── 👤 USER ACCOUNT ──╮\n\n"+
"🆔 User ID : "+user.telegramid+"\n"+
"💰 Balance : ₹"+balance+"\n\n"+
"╰────────────────────╯"

Bot.sendMessage(msg)
