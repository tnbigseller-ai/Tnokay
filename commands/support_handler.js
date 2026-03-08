/*CMD
  command: support_handler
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

let inSupport = User.getProperty("in_support")

if(!inSupport){
  return
}

// Stop if user sends command
if(message.startsWith("/")){
  return
}

let admin = 6404295823

// Forward message to admin
Api.sendMessage({
  chat_id: admin,
  text:
    "📩 *New Support Message*\n\n" +
    "👤 User: " + user.first_name +
    "\n🆔 ID: " + user.id +
    "\n\n💬 Message:\n" +
    message,
  parse_mode: "Markdown"
})

// Confirm to user
Bot.sendMessage("✅ Your message has been sent to support.\nPlease wait for reply.")

// Disable support mode
User.setProperty("in_support", false, "boolean")
