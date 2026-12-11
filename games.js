const games = {
	"cyberpunk-2077": {
		title: "Cyberpunk 2077",
		category: "ПК · Экшен-RPG",
		description: "Открытый мир Найт-Сити и история наёмника V.",
		cover: "assets/cyberpunk-2077.jpg",
		ratings: null,
		evidence: {
			observations: "Оценка ещё не опубликована: фактические игровые наблюдения не внесены.",
			version: "Не указана.",
			checkedAt: "Не указана.",
			sources: [],
			screenshots: []
		}
	},
	"space-marine-2": {
		title: "Warhammer 40,000: Space Marine 2",
		category: "ПК · Экшен от третьего лица",
		description: "Космодесантник Тит сражается с тиранидами.",
		cover: "assets/space-marine-2.jpg",
		ratings: null,
		evidence: {
			observations: "Оценка ещё не опубликована: фактические игровые наблюдения не внесены.",
			version: "Не указана.",
			checkedAt: "Не указана.",
			sources: [],
			screenshots: []
		}
	},
	"red-dead-redemption-2": {
		title: "Red Dead Redemption 2",
		category: "ПК · Приключенческий экшен",
		description: "История Артура Моргана и банды Ван дер Линде.",
		cover: "assets/red-dead-redemption-2.jpg",
		ratings: null,
		evidence: {
			observations: "Оценка ещё не опубликована: фактические игровые наблюдения не внесены.",
			version: "Не указана.",
			checkedAt: "Не указана.",
			sources: [],
			screenshots: []
		}
	}
};

const game = games[new URLSearchParams(window.location.search).get("game")];

if (!game) {
	document.title = "Игра не найдена — Без доната?";
	document.getElementById("page-title").textContent = "Игра не найдена";
	document.getElementById("game-category").textContent = "Такой карточки пока нет";
	document.getElementById("game-description").textContent = "Выбери игру из каталога, чтобы посмотреть её карточку.";
	document.getElementById("game-art").hidden = true;
	document.getElementById("game-score").hidden = true;
	document.getElementById("game-breakdown").hidden = true;
	document.getElementById("game-source").hidden = true;
} else {
	const cover = document.getElementById("game-cover");
	const scorePanel = document.getElementById("game-score");

	document.title = `${game.title} — Без доната?`;
	document.getElementById("page-title").textContent = game.title;
	document.getElementById("game-category").textContent = game.category;
	document.getElementById("game-description").textContent = game.description;
	cover.src = game.cover;
	document.getElementById("source-note").textContent = "Обложка используется для оформления карточки и не подтверждает оценку. Источники и материалы проверки пока не добавлены.";
	document.getElementById("source-observations").textContent = game.evidence.observations;
	document.getElementById("source-version").textContent = game.evidence.version;
	document.getElementById("source-date").textContent = game.evidence.checkedAt;

	function renderEvidenceLinks(elementId, links, emptyMessage) {
		const container = document.getElementById(elementId);

		if (!links.length) {
			container.textContent = emptyMessage;
			return;
		}

		for (const link of links) {
			const url = new URL(link.url, window.location.href);

			if (!["http:", "https:", "file:"].includes(url.protocol)) {
				throw new Error(`Unsupported evidence URL: ${link.url}`);
			}

			const anchor = document.createElement("a");
			anchor.href = url.href;
			anchor.textContent = link.label;
			anchor.target = "_blank";
			anchor.rel = "noopener noreferrer";
			container.append(anchor, document.createElement("br"));
		}
	}

	renderEvidenceLinks("source-links", game.evidence.sources, "Ссылки не добавлены.");
	renderEvidenceLinks("source-screenshots", game.evidence.screenshots, "Скриншоты не приложены.");

	if (!game.ratings) {
		scorePanel.classList.add("is-pending");
		document.getElementById("score-value").textContent = "—";
		document.getElementById("score-level").textContent = "Оценка ожидает публикации";
		document.getElementById("score-note").textContent = "Оценка появится после игрового тестирования.";
		document.getElementById("game-breakdown").hidden = true;
	} else {
		const score = Object.values(game.ratings).reduce((sum, rating) => sum + rating, 0) / 3;
		const level = score < 1.5 ? "низкий" : score < 2.5 ? "средний" : "высокий";
		const levelClass = { низкий: "low", средний: "medium", высокий: "high" }[level];

		scorePanel.classList.add(`score-${levelClass}`);
		document.getElementById("score-value").textContent = score.toFixed(1);
		document.getElementById("score-level").textContent = `${score.toFixed(1).replace(".", ",")} из 3 · ${level}`;
		document.getElementById("score-note").textContent = "Среднее трёх критериев.";

		for (const [criterion, rating] of Object.entries(game.ratings)) {
			document.querySelector(`[data-rating="${criterion}"]`).textContent = `${rating} / 3`;
		}
	}
}
