/*CMD
  command: save_file
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 📝 Send File

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let name = User.getProperty("new_name")
let desc = User.getProperty("new_desc")
let price = User.getProperty("new_price")

let file = request.document.file_id

let id = new Date().getTime()

Bot.setProperty("pkg_"+id,{
name:name,
desc:desc,
price:price,
type:"file",
file:file
},"json")

let list = Bot.getProperty("packages") || []
list.push(id)
Bot.setProperty("packages",list,"json")

Bot.sendMessage("✅ File added")
