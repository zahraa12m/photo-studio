// ===== 1. Menu toggle (phones) =====
var menuButton = document.getElementById("menu-button");
var menuList = document.getElementById("menu-list");

if (menuButton && menuList) {
  menuButton.addEventListener("click", function () {
    var isOpen = menuList.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
}

// ===== 2. Footer year =====
var yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ===== 3. Contact form validation =====
var form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var fields = ["name", "email", "subject", "message"];
    var allValid = true;

    for (var i = 0; i < fields.length; i++) {
      var input = document.getElementById(fields[i]);
      var errorBox = document.getElementById(fields[i] + "-error");

      if (!input || !errorBox) {
        continue;
      }

      var value = input.value.trim();
      var problem = "";

      if (value === "") {
        problem = "This field is required.";
      } else if (fields[i] === "email") {
        var atIndex = value.indexOf("@");
        var dotAfterAt = atIndex > -1 ? value.indexOf(".", atIndex) : -1;
        if (atIndex <= 0 || dotAfterAt === -1) {
          problem = "Please enter a valid email address.";
        }
      } else if (fields[i] === "message" && value.length < 10) {
        problem = "Message must be at least 10 characters.";
      }

      if (problem !== "") {
        errorBox.textContent = problem;
        input.classList.add("error-field");
        allValid = false;
      } else {
        errorBox.textContent = "";
        input.classList.remove("error-field");
      }
    }

    var successBox = document.getElementById("form-success");
    if (successBox) {
      if (allValid) {
        successBox.textContent = "Thank you! Your message has been received.";
        form.reset();
      } else {
        successBox.textContent = "";
      }
    }
  });
}