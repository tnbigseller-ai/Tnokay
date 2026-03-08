/*CMD
  command: /cutb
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

let args = message.split(" ")

if(args.length < 3){
Bot.sendMessage("Usage:\n/cutbalance user_id amount")
return
}

let userId = args[1]
let amount = parseFloat(args[2])

if(isNaN(amount)){
Bot.sendMessage("❌ Invalid amount")
return
}

let res = Libs.ResourcesLib.anotherUserRes("balance", userId)

res.remove(amount)

Api.sendMessage({
chat_id:userId,
text:"➖ Balance Deducted\n\nAmount: ₹"+amount
})

Bot.sendMessage("✅ Balance deducted")
