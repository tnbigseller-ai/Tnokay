/*CMD
  command: /addpromo_limit
  help: 
  need_reply: true
  auto_retry_time: 
  folder: ADMIN CONTROL 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let limit = parseInt(message)

if(isNaN(limit)){
Bot.sendMessage("❌ Invalid limit")
return
}

let code = User.getProperty("promo_code_name")
let reward = User.getProperty("promo_reward")

let promos = Bot.getProperty("promos") || {}

promos[code] = {
reward: reward,
limit: limit,
used: 0
}

Bot.setProperty("promos", promos, "json")

Bot.sendMessage(
"✅ Promo Code Created\n\n"+
"🎟 Code: "+code+"\n"+
"💰 Reward: ₹"+reward+"\n"+
"🔢 Limit: "+limit
)
