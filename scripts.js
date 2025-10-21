// Gerenciar estado dos checkboxes
const checkboxes = document.querySelectorAll('input[type="checkbox"]');
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

// Carregar estado salvo
checkboxes.forEach((checkbox) => {
	const saved = localStorage.getItem(checkbox.id);
	if (saved === "true") {
		checkbox.checked = true;
		updateCheckboxStyle(checkbox);
	}

	checkbox.addEventListener("change", function () {
		localStorage.setItem(this.id, this.checked);
		updateCheckboxStyle(this);
		updateProgress();
	});
});

function updateCheckboxStyle(checkbox) {
	const label = checkbox.nextElementSibling;
	if (checkbox.checked) {
		label.classList.add("line-through", "opacity-60");
	} else {
		label.classList.remove("line-through", "opacity-60");
	}
}

function updateProgress() {
	const total = checkboxes.length;
	const completed = document.querySelectorAll(
		'input[type="checkbox"]:checked',
	).length;
	const percentage = Math.round((completed / total) * 100);

	progressBar.style.width = percentage + "%";
	progressText.textContent = `Progresso: ${percentage}% (${completed}/${total} tarefas concluídas)`;

	// Mostrar mensagem de parabéns quando completar
	if (percentage === 100) {
		setTimeout(() => {
			progressText.innerHTML = `🎉 <strong>Parabéns!</strong> Projeto concluído com sucesso! (${completed}/${total} tarefas)`;
			progressText.classList.add("text-green-600", "font-medium");
		}, 500);
	} else {
		progressText.classList.remove("text-green-600", "font-medium");
	}
}

// Inicializar progresso
updateProgress();
