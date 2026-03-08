/*CMD
  command: Confirm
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

let balance = Libs.ResourcesLib.userRes("balance")

let price = parseFloat(User.getProperty("selectedPrice"))
let duration = User.getProperty("buyDuration")
let mode = User.getProperty("buyMode")

// 🔹 SESSION CHECK
if (!mode || !duration) {
  Bot.sendMessage("❌ Session expired. Try again.")
  Bot.runCommand("/start")
  return
}

// 🔹 PRICE CHECK
if (!price || isNaN(price) || price <= 0) {
  Bot.sendMessage("❌ Price error. Try again.")
  Bot.runCommand("/start")
  return
}

// 🔹 BALANCE CHECK
if (parseFloat(balance.value()) < price) {
  Bot.sendMessage("❌ Your balance is lower than Subkey price")
  Bot.runCommand("/start")
  return
}

// 🔹 GET STOCK SAFELY
let stock = Bot.getProperty("stock_" + mode + "_" + duration)

if (!stock) {
  stock = []
}

// If stock stored as string accidentally → convert
if (typeof stock === "string") {
  try {
    stock = JSON.parse(stock)
  } catch (e) {
    stock = []
  }
}

// 🔹 STOCK CHECK
if (!Array.isArray(stock) || stock.length === 0) {
  Bot.sendMessage("❌ Out Of Stock, please wait till admin add stock")
  Bot.runCommand("/start")
  return
}

// 🔹 PROCESS PURCHASE
let key = stock[0]
stock.shift()

Bot.setProperty("stock_" + mode + "_" + duration, stock, "json")

// 🔹 SAVE PURCHASE TO USER HISTORY
let purchases = User.getProperty("my_purchases")

if(!purchases){
  purchases = []
}

if(typeof purchases === "string"){
  try{
    purchases = JSON.parse(purchases)
  }catch(e){
    purchases = []
  }
}

// Push new purchase
purchases.push({
  key: key,
  mode: mode,
  duration: duration,
  date: new Date().toLocaleDateString()
})

// Save back
User.setProperty("my_purchases", purchases, "json")

// Deduct balance safely
balance.remove(parseFloat(price))

// 🔹 SEND KEY TO USER
Bot.sendMessage(
  "✅ *New Purchase*\n\n" +
  "👤 Username: " + user.first_name +
  "\n🎮 Mode: " + mode +
  "\n⏳ Duration: " + duration + " Days" +
  "\n🔑 Subkey: `" + key + "`" +
  "\n\n🙏 Thanks for purchasing from this bot",
  { parse_mode: "Markdown" }
)

// 🔔 ADMIN NOTIFICATION
let admin = 6404295823  // use fixed admin ID

Api.sendMessage({
  chat_id: admin,
  text:
    "🛒 New Purchase Alert\n\n" +
    "👤 User: " + user.first_name +
    "\n🆔 Api ID: " + user.id +
    "\n🎮 Mode: " + mode +
    "\n⏳ Duration: " + duration + " Days" +
    "\n💰 Price: ₹" + price +
    "\n📦 Remaining Stock: " + stock.length
})

Bot.runCommand("/start")
