/*CMD
  command: /service_select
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

// ==============================
// DELETE PREVIOUS MESSAGE
// ==============================
if(request.message){
  Api.deleteMessage({
    chat_id: chat.chatid,
    message_id: request.message.message_id
  })
}

let id = params;

// Get services
let services = Bot.getProperty("services");

// Fix if stored as string
if(typeof services === "string"){
services = JSON.parse(services)
}

// Check services
if (!services || !Array.isArray(services) || services.length == 0) {
Bot.sendMessage("❌ No services available.");
return;
}

// Find service
let service = services.find(s => String(s.id) === String(id));

if (!service) {
Bot.sendMessage("❌ Service not found.");
return;
}

// Store selected service id
User.setProperty("selected_service_id", id, "string");

let packages = service.packages;

if(!packages){
Bot.sendMessage("❌ No packages available.");
return;
}

// Convert object → array if needed
let pkgs = Array.isArray(packages) ? packages : Object.values(packages);

let buttons = [];

for (let i = 0; i < pkgs.length; i++) {

let pkg = pkgs[i];

let name = pkg.name || ("Package " + (i+1));

buttons.push([
{
title: name,
command: "/package_select " + i
}
]);

}

let text =
"📢 *Select Package*\n\n"+
"Choose package for *"+(service.name || "Service")+"*";

// Safe send (avoid edit error)
Bot.sendInlineKeyboard(buttons, text);
