document.querySelectorAll(".contact-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const status = form.querySelector(".form-status");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      status.textContent = "Please complete all fields.";
      return;
    }

    if (!emailPattern.test(email)) {
      status.textContent = "Please enter a valid email address.";
      return;
    }

    status.textContent = "Thank you. Your message is ready to send.";
    form.reset();
  });
});

const bmiForm = document.getElementById("bmi-form");

if (bmiForm) {
  bmiForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const height = Number(document.getElementById("height").value);
    const weight = Number(document.getElementById("weight").value);
    const result = document.getElementById("bmi-result");

    if (!height || !weight || height <= 0 || weight <= 0) {
      result.textContent = "Please enter a valid height and weight.";
      return;
    }

    const bmi = weight / ((height / 100) ** 2);
    let category = "Normal";

    if (bmi < 18.5) {
      category = "Underweight";
    } else if (bmi < 25) {
      category = "Normal";
    } else if (bmi < 30) {
      category = "Overweight";
    } else {
      category = "Obese";
    }

    result.textContent = `Your BMI is ${bmi.toFixed(1)}. Category: ${category}.`;
  });
}
