/*CMD
  command: /addpromo_reward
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

let amount = parseFloat(message)

if(isNaN(amount)){
Bot.sendMessage("❌ Send valid amount")
return
}

User.setProperty("promo_reward", amount)

Bot.sendMessage("🔢 Send Promo Usage Limit")

Bot.run({
command: "/addpromo_limit",
wait_for: "message"
})
