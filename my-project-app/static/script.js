const button = document.querySelector("#hello-button");
const result = document.querySelector("#result");

button.addEventListener("click", async () => {
  result.textContent = "Loading...";

  try {
    const response = await fetch("/hello");

    if (!response.ok) {
      throw new Error("Request failed");
    }

    result.textContent = await response.text();
  } catch {
    result.textContent = "Could not connect to the Flask route.";
  }
});
