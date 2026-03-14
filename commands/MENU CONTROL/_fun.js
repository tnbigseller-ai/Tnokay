/*CMD
  command: /fun
  help: 
  need_reply: false
  auto_retry_time: 
  folder: MENU CONTROL

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 💰 add fund
  group: 
CMD*/

let qr = Bot.getProperty("payment_qr")
let upi = Bot.getProperty("upi_id")

let msg =
"💰 *Add Funds*\n\n"+
"Scan the QR code or pay using UPI.\n\n"+
"📸 After payment, send the *payment screenshot*."

if(qr){
Api.sendPhoto({
photo: qr,
caption: msg,
parse_mode: "Markdown"
})
}else{
Bot.sendMessage(msg)
}

Bot.runCommand("/saveo")
