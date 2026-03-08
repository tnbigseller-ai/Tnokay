/*CMD
  command: /setQr
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: please send image with /setQr

  <<KEYBOARD

  KEYBOARD
  aliases: 📝 set qr image
  group: 
CMD*/

if(user.telegramid != Bot.getProperty("single_admin_id")){
  return Api.sendMessage({text:"❌ You are not authorized!"});
}

if(!request.photo){
  Bot.sendMessage("❌ Send QR image with caption /setqr")
  return
}

// Save file_id (best practice)
let fileId = request.photo[request.photo.length - 1].file_id

Bot.setProperty("qr_code", fileId, "string")

Bot.sendMessage("✅ QR Code Saved Successfully")
