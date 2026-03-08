/*CMD
  command: /reply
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

let admin = 6404295823

// Check admin
if (user.telegramid != admin) {
  Bot.sendMessage("❌ You are not admin")
  return
}

// Split command message
let parts = message.split(" ")

if (parts.length < 3) {
  Bot.sendMessage("Usage:\n/reply USER_ID message")
  return
}

let target = parts[1]
let replyText = parts.slice(2).join(" ")

// Send message (NO Markdown)
Api.sendMessage({
  chat_id: target,
  text: "🎧 Support Reply\n\n" + replyText
})

Bot.sendMessage("Reply sent ✅")
