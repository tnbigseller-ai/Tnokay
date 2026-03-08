/*CMD
  command: /get_amount
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let amount = parseFloat(message)

if(isNaN(amount) || amount <= 0){
Bot.sendMessage("❌ Invalid amount\n\nPlease enter a valid number.")
return
}

User.setProperty("fund_amount", amount)

Bot.sendMessage(
"🔐 *Enter Redeem Code*\n\n"+
"• Minimum: 10 characters\n"+
"• Maximum: 20 characters\n\n"+
"Example: `ABCD1234EF`",
{parse_mode:"Markdown"}
)

Bot.runCommand("/get_code")
