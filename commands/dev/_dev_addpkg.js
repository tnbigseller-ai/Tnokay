/*CMD
  command: /dev_addpkg
  help: 
  need_reply: true
  auto_retry_time: 
  folder: dev
  answer: name

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let step = User.getProperty("pkg_step")

if(!step){ return }

// STEP 1 NAME
if(step == "name"){

User.setProperty("pkg_name",message,"string")

Bot.sendMessage("💰 Send Package Price")

User.setProperty("pkg_step","price","string")

return
}

// STEP 2 PRICE
if(step == "price"){

User.setProperty("pkg_price",message,"string")

Bot.sendMessage("📂 Send File or Script")

User.setProperty("pkg_step","file","string")

return
}

// STEP 3 FILE
if(step == "file"){

User.setProperty("pkg_file",message,"string")

Bot.sendMessage("📝 Send Description")

User.setProperty("pkg_step","desc","string")

return
}

// STEP 4 DESCRIPTION
if(step == "desc"){

let admin = 6404295823

let name = User.getProperty("pkg_name")
let price = User.getProperty("pkg_price")
let file = User.getProperty("pkg_file")

let desc = message

let id = new Date().getTime()

Bot.setProperty("pending_pkg_"+id,{
name:name,
price:price,
file:file,
desc:desc,
dev:user.telegramid,
devname:user.first_name
},"json")

Api.sendMessage({
chat_id: admin,
text:
"📦 *New Package Approval*\n\n"+
"👤 Developer: "+user.first_name+"\n"+
"📦 Name: "+name+"\n"+
"💰 Price: "+price+"\n"+
"📝 Description: "+desc,
parse_mode:"Markdown",
reply_markup:{
inline_keyboard:[
[
{text:"✅ Approve",callback_data:"/approvepkg "+id},
{text:"❌ Reject",callback_data:"/rejectpkg "+id}
]
]
}
})

Bot.sendMessage("📨 Package sent for admin approval")

User.setProperty("pkg_step",null)

}
