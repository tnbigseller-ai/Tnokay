/*CMD
  command: /removepkg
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

let id = params

if(!id){
Bot.sendMessage("❌ Send package id\nExample:\n/removepkg 1")
return
}

let list = Bot.getProperty("packages")

if(!list){
Bot.sendMessage("❌ No packages found")
return
}

let newList = []

for(let i in list){

if(list[i] != id){
newList.push(list[i])
}

}

Bot.setProperty("packages", newList, "json")

Bot.setProperty("pkg_"+id, null)

Bot.sendMessage("✅ Package removed successfully")
