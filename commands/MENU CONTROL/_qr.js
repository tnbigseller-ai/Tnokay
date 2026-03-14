/*CMD
  command: /qr
  help: 
  need_reply: true
  auto_retry_time: 
  folder: MENU CONTROL
  answer: *please send image of your qr code*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (!request.photo) {
  Bot.sendMessage("❌ Please send a QR image")
  return
}

let fileId = request.photo[request.photo.length - 1].file_id

Bot.setProperty("payment_qr", fileId, "string")

Bot.sendMessage("✅ QR Code saved successfully")
