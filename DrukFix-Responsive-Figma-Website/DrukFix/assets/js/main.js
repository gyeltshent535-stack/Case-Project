
function demoSave(e,msg){e.preventDefault();alert(msg||"Saved in this demonstration.");}
function searchRows(inputId,tableId){var i=document.getElementById(inputId),t=document.getElementById(tableId);if(!i||!t)return;i.addEventListener("keyup",function(){var q=i.value.toLowerCase(),r=t.getElementsByTagName("tr");for(var n=1;n<r.length;n++){r[n].style.display=r[n].innerText.toLowerCase().includes(q)?"":"none";}});}
function imagePreview(input){var p=document.getElementById("preview");if(input.files[0]){p.src=URL.createObjectURL(input.files[0]);p.style.display="block";}}
function message(s){alert(s);}
