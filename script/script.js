var input = document.querySelector("input");
input.max = new Date().toISOString().split("T")[0]; // set max date to today
var div = document.querySelector(".result");

function calc() {
  if (input.value !== "") {
    // Convert input to Date object
    var birthDate = new Date(input.value);

    var d1 = birthDate.getDate();
    var m1 = birthDate.getMonth() + 1; // because months start at zerooo
    var y1 = birthDate.getFullYear();

    var today = new Date();
    var d2 = today.getDate();
    var m2 = today.getMonth() + 1;
    var y2 = today.getFullYear();

    var d3 = d2 - d1;
    var m3 = m2 - m1;
    var y3 = y2 - y1;

    if (d3 < 0) {
      m3--;
      var prevMonthDays = new Date(y2, m2 - 1, 0).getDate();
      d3 += prevMonthDays;
    }

    if (m3 < 0) {
      y3--;
      m3 += 12;
    }

    div.innerHTML = `<h3>You are  ${y3} years, ${m3} months, and ${d3} days </h3>`;
  } else {
    div.innerHTML = `<h3>You must write your date first</h3>`;
  }

  input.value = "";
}
