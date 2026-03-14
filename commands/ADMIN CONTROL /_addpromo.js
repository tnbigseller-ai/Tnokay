/*CMD
  command: /addpromo
  help: 
  need_reply: true
  auto_retry_time: 
  folder: ADMIN CONTROL 
  answer: please enter promo code name

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if(user.telegramid != Bot.getProperty("single_admin_id")){
  return Api.sendMessage({text:"❌ You are not authorized!"});
}

User.setProperty("promo_code_name", message)

Bot.sendMessage("💰 Send Promo Reward Amount")

Bot.run({
command: "/addpromo_reward",
wait_for: "message"
})
