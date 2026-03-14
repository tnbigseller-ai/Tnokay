/*CMD
  command: /pro
  help: 
  need_reply: false
  auto_retry_time: 
  folder: ADMIN CONTROL 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let promos = Bot.getProperty("promos")

if(!promos){
Bot.sendMessage("❌ No promo codes created.")
return
}

let msg = "╭━━━ 🎟 *PROMO CODES LIST* ━━━╮\n\n"

for(let code in promos){

let promo = promos[code]

let reward = promo.reward || 0
let limit = promo.limit || 0
let used = promo.used || 0
let remaining = limit - used

msg +=
"🎟 *Code:* `"+code+"`\n"+
"💰 Reward: ₹"+reward+"\n"+
"📊 Limit: "+limit+"\n"+
"✅ Used: "+used+"\n"+
"🟢 Remaining: "+remaining+"\n"+
"━━━━━━━━━━━━━━\n"

}

msg += "\n╰━━━━━━━━━━━━━━━━━━━━╯"

Bot.sendMessage(msg,{parse_mode:"Markdown"})
