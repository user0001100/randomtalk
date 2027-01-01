// Copy a starter locally; chat activity and matching are unchanged.
for (const button of document.querySelectorAll("[data-copy]")) {
  button.classList.add("copy-ready")
  button.addEventListener("click",async()=>{
    const status=document.querySelector(".copy-status")
    try {
      await navigator.clipboard.writeText(button.dataset.copy)
      if(status) status.textContent="Question copied."
    } catch {
      if(status) status.textContent="Copy is unavailable. You can select and copy the question manually."
    }
  })
}
