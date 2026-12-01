const button = document.querySelector("#hello-button");
const result = document.querySelector("#result");

button.addEventListener("click", async () => {
  result.textContent = "Connecting...";

  try {
    const response = await fetch("/hello");

    if (!response.ok) {
      throw new Error("Request failed");
    }

    result.textContent = await response.text();
  } catch (error) {
    result.textContent = "Connection failed.";
  }
});
