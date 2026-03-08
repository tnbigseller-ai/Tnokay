/*CMD
  command: /reject_fund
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

let uid = params
if(!uid){ return }

// remove stored request
Bot.setProperty("fund_" + uid, null)

// notify user
Api.sendMessage({
  chat_id: uid,
  text: "❌ Your deposit request was rejected by admin."
})

// admin notification only
Bot.sendMessage(
"✅ Payment rejected"
)
