/*CMD
  command: /rd
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: *please enter promo code to redeem*

  <<KEYBOARD

  KEYBOARD
  aliases: 🎁 redeem promo code
  group: 
CMD*/

let code = message

let promos = Bot.getProperty("promos")

if(!promos || !promos[code]){
Bot.sendMessage("❌ Invalid promo code")
return
}

let promo = promos[code]

if(promo.used >= promo.limit){
Bot.sendMessage("❌ Promo code expired")
return
}

// check if already used
let used = User.getProperty("used_promo_"+code)

if(used){
Bot.sendMessage("❌ You already used this promo")
return
}

// add balance
let balance = Libs.ResourcesLib.userRes("balance")
balance.add(promo.reward)

// mark used
User.setProperty("used_promo_"+code, true)

promo.used += 1
promos[code] = promo

Bot.setProperty("promos", promos, "json")

Bot.sendMessage(
"🎉 Promo Applied Successfully!\n\n"+
"💰 Reward: ₹"+promo.reward+"\n"+
"💳 Added to your balance"
)
