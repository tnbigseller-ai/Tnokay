/*CMD
  command: /save_script
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: script send

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let name = User.getProperty("new_name")
let desc = User.getProperty("new_desc")
let price = User.getProperty("new_price")

let id = new Date().getTime()

Bot.setProperty("pkg_"+id,{
name:name,
desc:desc,
price:price,
type:"script",
script:message
},"json")

let list = Bot.getProperty("packages") || []
list.push(id)
Bot.setProperty("packages",list,"json")

Bot.sendMessage("✅ Script added")
