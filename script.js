const form = document.querySelector("#calorie-form");
const results = document.querySelector("#results");
const errorMessage = document.querySelector("#form-error");
const resetButton = document.querySelector("#reset-button");

const formatCalories = (value) => `${Math.round(value).toLocaleString()} kcal`;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMessage.textContent = "";

  const age = Number(document.querySelector("#age").value);
  const gender = document.querySelector("#gender").value;
  const height = Number(document.querySelector("#height").value);
  const weight = Number(document.querySelector("#weight").value);
  const activity = Number(document.querySelector("#activity").value);

  if (!age || !gender || !height || !weight || !activity) {
    errorMessage.textContent = "Please complete every field to see your estimate.";
    return;
  }
  if (age < 15 || age > 100 || height < 120 || height > 230 || weight < 35 || weight > 300) {
    errorMessage.textContent = "Please check your measurements and use the ranges shown in each field.";
    return;
  }

  // Mifflin–St Jeor: a widely used estimate of resting energy expenditure.
  const genderAdjustment = gender === "male" ? 5 : gender === "female" ? -161 : -78;
  const bmr = (10 * weight) + (6.25 * height) - (5 * age) + genderAdjustment;
  const maintenance = bmr * activity;

  document.querySelector("#maintain-calories").textContent = formatCalories(maintenance);
  document.querySelector("#lose-calories").textContent = formatCalories(Math.max(maintenance - 500, 1200));
  document.querySelector("#gain-calories").textContent = formatCalories(maintenance + 300);
  results.hidden = false;
  results.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

resetButton.addEventListener("click", () => {
  results.hidden = true;
  errorMessage.textContent = "";
  form.reset();
  document.querySelector("#age").focus();
});
