document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn");
  const sidebar = document.getElementById("sidebar");

  const links = document.querySelectorAll("#sidebar a");
  const currentPath = window.location.pathname.split("/").pop() || "index.html";

  links.forEach(link => {
    if (link.getAttribute("href") === currentPath) {
      link.classList.add("bg-gray-600", "font-bold", "text-blue-400", "border-l-4", "border-blue-500");
    }
  });

  if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", () => {
      sidebar.classList.toggle("hidden");
    });
  }
});
function openoverlay(){
  document.getElementById("overlay").classList.remove("hidden");
}

function closeoverlay(){
 //document.getElementById("overlay").classList.add('hidden')
 window.history.back();
}


function submitgmail(){
  let email=document.getElementById("gmail");

  alert("gmail entered:"+email);
  closeoverlay();
}