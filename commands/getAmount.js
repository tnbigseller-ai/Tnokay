/*CMD
  command: getAmount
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

let amount = parseFloat(message)

if(isNaN(amount) || amount <= 0){
  Bot.sendMessage("❌ Invalid amount. Enter valid number.")
  Bot.runCommand("getAmount")
  return
}

// Save amount
User.setProperty("add_amount", amount.toString(), "string")

let upi = Bot.getProperty("upi_id")
let qr = Bot.getProperty("qr_code")
let admin = Bot.getProperty("admin_id")

// UPI check
let upiText = upi ? upi : "notSet"

let caption =
"💳 Payment Details\n\n" +
"Amount: ₹" + amount + "\n\n" +
"UPI ID: " + upiText

// Show admin setup hint only to admin
if(!upi && user.id.toString() == admin){
  caption += "\n\n⚠️ If you are admin please set UPI ID"
}

caption += "\n\nSend payment screenshot after payment."

// Send QR if available
if(qr){
  Api.sendPhoto({
    photo: qr,
    caption: caption
  })
}else{
  Bot.sendMessage(caption)
}

Bot.runCommand("getScreenshot")
