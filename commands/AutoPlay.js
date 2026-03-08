/*CMD
  command: AutoPlay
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

let duration = User.getProperty("buyDuration")
User.setProperty("buyMode", "autoplay", "string")

let price = Bot.getProperty("price_autoplay_" + duration)
let reseller = User.getProperty("reseller")

// If reseller, try reseller price first
if(reseller){
  let rPrice = User.getProperty("reseller_price_autoplay_" + duration)
  if(rPrice){
    price = rPrice
  }
}

// ✅ PRICE NOT SET CHECK
if(!price){
  
  let msg = "❌ Price: notSet"
  
  if(user.id.toString() == Bot.getProperty("admin_id")){
    msg += "\n\n⚠️ If you are admin please set price using"
  }
  
  Bot.sendMessage(msg)
  Bot.runCommand("/start")
  return
}

// Get stock safely
let stock = Bot.getProperty("stock_autoplay_" + duration)
if(!stock){ stock = [] }

// Save selected price safely as string
User.setProperty("selectedPrice", price.toString(), "string")

Bot.sendKeyboard("Confirm,Cancel",
"🧾 Invoice\n\n" +
"🎮 Mode: AutoPlay\n" +
"🕜 Duration: " + duration + " Days\n" +
"💰 Price: ₹" + price +
"\n📦 Stock Available: " + stock.length
)
