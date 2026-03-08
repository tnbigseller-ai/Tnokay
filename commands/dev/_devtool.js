/*CMD
  command: /devtool
  help: 
  need_reply: false
  auto_retry_time: 
  folder: dev

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let admin = 6404295823
let dev = Bot.getProperty("dev_" + user.telegramid)

if(dev){

Api.sendMessage({
text:
"👨‍💻 *Developer Panel*\n\n"+
"Welcome "+user.first_name,
parse_mode:"Markdown",
reply_markup:{
inline_keyboard:[

[{text:"⚙ Bot Status",callback_data:"/botstatus"}],

[{text:"📦 Add Package",callback_data:"/dev_addpkg"}],

[{text:"💰 Earnings",callback_data:"/dev_earn"}],

[{text:"👤 My Info",callback_data:"/dev_info"}],

[{text:"⬅ Back",callback_data:"/start"}]

]
}
})

return
}

// request developer access

Api.sendMessage({
text:"📨 *Developer Request Sent*\n\nAdmin will review your request.",
parse_mode:"Markdown"
})

Api.sendMessage({
chat_id: admin,
text:
"📢 *Developer Access Request*\n\n"+
"👤 "+user.first_name+"\n"+
"🆔 `"+user.telegramid+"`\n\n"+
"Use:\n`/adddev "+user.telegramid+"`",
parse_mode:"Markdown"
})
