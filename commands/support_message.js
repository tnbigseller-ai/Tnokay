/*CMD
  command: support_message
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let supportMode = User.getProperty("support_mode")

if(!supportMode){
  return
}

// Ignore commands
if(message && typeof message === "string" && message.startsWith("/")){
  return
}

let admin = 6404295823

// Safe username display
let username = user.username ? "@" + user.username : (user.first_name || "No Name")

// ✅ If photo sent
if(message && message.photo && message.photo.length > 0){

  let fileId = message.photo[message.photo.length - 1].file_id

  Api.sendPhoto({
    chat_id: admin,
    photo: fileId,
    caption:
      "📩 New Support Photo\n\n" +
      "👤 User: " + username +
      "\n🆔 Telegram ID: " + user.id
  })

}
// ✅ If text sent
else if(message && typeof message === "string"){

  Api.sendMessage({
    chat_id: admin,
    text:
      "📩 New Support Message\n\n" +
      "👤 User: " + username +
      "\n🆔 Telegram ID: " + user.id +
      "\n\n💬 " + message
  })

}
// ❌ If nothing valid
else{
  Bot.sendMessage("❌ Please send text or image.")
  return
}

// Confirm to user
Bot.sendMessage("✅ Your message has been sent to support.")

// Disable support mode
User.setProperty("support_mode", false, "boolean")
