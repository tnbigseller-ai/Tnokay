/*CMD
  command: /setUpi
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: please enter UPI ID to set.

  <<KEYBOARD

  KEYBOARD
  aliases: 🏷️ set upi id
  group: 
CMD*/

if(user.telegramid != Bot.getProperty("single_admin_id")){
  return Api.sendMessage({text:"❌ You are not authorized!"});
}

let upi = message.replace("/setupi ", "")

if(!upi){
  Bot.sendMessage("Usage:\n/setupi yourupi@upi")
  return
}

Bot.setProperty("upi_id", upi, "string")
Bot.sendMessage("✅ UPI ID Updated:\n" + upi)
