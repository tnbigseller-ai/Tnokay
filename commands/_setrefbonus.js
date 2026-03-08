/*CMD
  command: /setrefbonus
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

let amount = parseFloat(params)

if(isNaN(amount)){
Bot.sendMessage("Usage:\n/setrefbonus amount")
return
}

Bot.setProperty("ref_bonus", amount)

Bot.sendMessage("✅ Referral bonus set to ₹"+amount)
