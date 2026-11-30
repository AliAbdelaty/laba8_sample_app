// Menu manipulation   (Listing 8.32, the refactored version of Listing 8.30)
// Plain ES5 + the Turbolinks 5 page-load event ("turbolinks:load"),
// because this app uses Rails 5.0 with Turbolinks instead of Turbo/Importmap.

// Adds a toggle listener.
function addToggleListener(selected_id, menu_id, toggle_class) {
  var selected_element = document.querySelector("#" + selected_id);
  if (!selected_element) { return; }   // "Account" exists only when logged in
  selected_element.addEventListener("click", function(event) {
    event.preventDefault();
    var menu = document.querySelector("#" + menu_id);
    menu.classList.toggle(toggle_class);
  });
}

// Add toggle listeners to listen for clicks.
document.addEventListener("turbolinks:load", function() {
  addToggleListener("hamburger", "navbar-menu",   "collapse");
  addToggleListener("account",   "dropdown-menu", "active");
});
