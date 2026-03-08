/*CMD
  command: /setprice
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 💸 price manage
  group: 
CMD*/

if(user.telegramid != Bot.getProperty("single_admin_id")){
  return Api.sendMessage({text:"❌ You are not authorized!"});
}

// Remove command text
let text = message.replace("/setprice ", "")
let args = text.split(" ")

if(args.length != 3){
  Bot.sendMessage("Usage:\n/setprice autoplay 7 200")
  return
}

let mode = args[0].toLowerCase()
let duration = args[1]
let price = parseFloat(args[2])

if(mode != "autoplay" && mode != "autoque"){
  Bot.sendMessage("❌ Mode must be autoplay or autoque /setprice autoplay 7 200")
  return
}

if(duration != "7" && duration != "30"){
  Bot.sendMessage("❌ Duration must be 7 or 30")
  return
}

if(!price || price <= 0){
  Bot.sendMessage("❌ Invalid price")
  return
}

// Save price as string (safer in BB)
Bot.setProperty("price_" + mode + "_" + duration, price.toString(), "string")

Bot.sendMessage(
"✅ Price Updated\n\n" +
"Mode: " + mode +
"\nDuration: " + duration + " Days" +
"\nPrice: ₹" + price
)
