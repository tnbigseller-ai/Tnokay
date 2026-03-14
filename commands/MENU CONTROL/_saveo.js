/*CMD
  command: /saveo
  help: 
  need_reply: true
  auto_retry_time: 
  folder: MENU CONTROL
  answer: *Please Send Payment Proof After Payment*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let admin = 6404295823

if(!request.photo){
Bot.sendMessage("❌ Please send a screenshot image")
return
}

let fileId = request.photo[0].file_id

let caption =
"💰 *New Payment Request*\n\n"+
"👤 User: "+user.first_name+"\n"+
"🆔 ID: "+user.telegramid+"\n"+
"📎 Username: @"+user.username+"\n\n"+
"Check the payment proof."

Api.sendPhoto({
chat_id: admin,
photo: fileId,
caption: caption,
parse_mode: "Markdown"
})

Bot.sendMessage("✅ Payment proof sent to admin.\nPlease wait for approval.")
