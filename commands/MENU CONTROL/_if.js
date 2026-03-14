/*CMD
  command: /if
  help: 
  need_reply: false
  auto_retry_time: 
  folder: MENU CONTROL
  answer: *please send your upi id to set*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let admin = Bot.getProperty("admin")

if(user.telegramid != admin){
return
}

Bot.setProperty("upi_id", message, "string")

Bot.sendMessage("✅ UPI ID saved successfully")
