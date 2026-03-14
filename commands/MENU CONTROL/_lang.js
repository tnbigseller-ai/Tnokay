/*CMD
  command: /lang
  help: 
  need_reply: false
  auto_retry_time: 
  folder: MENU CONTROL

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.sendInlineKeyboard([
[{title:"English",command:"/set_language en"}],
[{title:"Hindi",command:"/set_language hi"}],
[{title:"Tamil",command:"/set_language ta"}],
[{title:"Arabic",command:"/set_language ar"}],
[{title:"Telugu",command:"/set_language te"}],
[{title:"Bengali",command:"/set_language bn"}]
],"Choose language")
