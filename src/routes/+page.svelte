<script>
	// Bilete: Ivar Aasen, 1895 (Wikimedia Commons, offentleg eigedom).

	const rawQuestions = [
		{
			text: 'Kva er nynorsk?',
			options: [
				'Ei dialekt',
				'Eit framandspråk',
				'Eit av dei to offisielle norske skriftspråka',
				'En norskgjort version af dansk'
			],
			correct: 2,
			explanation: 'Ingen lureri her, me tek det gradvis.'
		},
		{
			text: 'Kva kallar ein det når eit ord kan skrivast på fleire rette måtar på nynorsk?',
			options: ['Sideformer', 'Rettskrivingsvariasjon', 'Valfrie ord', 'Valfrie former'],
			correct: 3,
			explanation: 'Som du kanskje skjønar, så likar ikkje eg valfridom så godt.'
		},
		{
			text: 'Kva for eit av desse verba skal ende på a ifølgje Språkrådet?',
			options: ['kaste', 'bake', 'skrive', 'lyse'],
			correct: 1,
			explanation: 'Du lurer sikkert på kvifor? Har ikkje peiling 🫠'
		},
		{
			text: 'Korleis teller ein på nynorsk?',
			options: [
				'1, 2, 3, 4, 5, 6, ...',
				'ein, to, tri, fire, fæm, sæks, sju',
				'I, II, III, IV, V, VI...',
				'tipun, tegnip, odtap, besa, armun, kat, tovap ...'
			],
			correct: 0,
			explanation:
				'Det hadde vel ikkje vore så dumt å innføre eit eige talsystem i nynorsk likevel? (det var ironisk, om du ikkje skjønte det 🙂)'
		},
		{
			text: 'Eg veit at du er lei av meg no, Kine, men kva er kløyvd infinitiv?',
			options: [
				'Spør du meg (Albert), har eg framleis inga aning.',
				'Spør ...set inn namn her',
				'Det ligg i ordet: oppdelt infinitt verbalform',
				'Når eit verb kan ha to ulike bøyingsformer i fortid.'
			],
			correct: 0,
			explanation: 'Eg har faktisk ikkje snøring, men du kan jo prøve å tyde det Språkrådet seier.'
		},
		{
			text: 'Som du kanskje veit, får hokjønnsord -a i bunden form eintal og -er / -ene i fleirtal. Korleis bøyer ein då hokjønnsordet "setning"?',
			options: [
				'ei setning - setninga - setningar - setningane',
				'ei setning - setninga - setninger - setningene',
				'ei setning - setningen - setninger - setningene',
				'ei setning - setningen - setningar - setningane'
			],
			correct: 0,
			explanation:
				'Jøss, hokjønnsord som sluttar på -ing skal visst ha hankjønnsending i fleirtal. Nydeleg.'
		},
		{
			text: 'Kva er eit unntak i nynorsk?',
			options: [
				'Eit ord som følgjer regelen.',
				'Eit ord som ikkje følgjer regelen, men som alle likevel godtek',
				'Eit ord med to valfrie former.',
				'Eit ord som er forbode å bruke.'
			],
			correct: 1,
			explanation: 'Og nynorsk har mange av dei...'
		},
		{
			text: 'Korleis bøyer ein "dotter" i fleirtal på nynorsk?',
			options: ['dottrar', 'dotrar', 'døtrer', 'døttrar'],
			correct: 2,
			explanation: 'Velkomen til nynorsk.'
		},
		{
			text: 'Nynorsk har sjølvsagt eit heilt eige ord for vindu. Kva er det?',
			options: ['vindu', 'rute', 'vindauge', 'glasrute'],
			correct: 2,
			explanation:
				'Vind + auge. Fordi kvifor ikkje? Forresten er det valfritt om det skal slutte på -a eller -e (vindauge/vindauga).'
		},
		{
			text: 'Kva for eitt av desse orda er hokjønn på nynorsk, men hankjønn på bokmål?',
			options: ['liste', 'stol', 'bil', 'bror'],
			correct: 0,
			explanation: 'Ei liste. Her er det vel eigentleg bokmål der det er valfritt, men uansett!'
		},
		{
			text: 'Kva for eitt av desse orda er hokjønn på nynorsk?',
			options: ['problem', 'hjelp', 'svar', 'spørsmål'],
			correct: 1,
			explanation: 'Ei hjelp - hjelpa. Problem, svar og spørsmål er inkjekjønn.'
		},
		{
			text: 'Kor mange unntak er det eigentleg i nynorsk?',
			options: ['Nokre få', 'Eitt eller to', 'Ingen', 'Ja'],
			correct: 3,
			explanation: 'Om alt er eit unntak, er ingenting eit unntak 😁'
		},
		{
			text: 'Du finn eit ord i ordboka med to valfrie former. Kva gjer du?',
			options: [
				'Vel den eine og held deg til den',
				'Brukar begge i same setning for å vere sikker',
				'Spør Språkrådet kva dei har røykt',
				'Går tilbake til bokmål og gløymer heile greia'
			],
			correct: 1,
			explanation: 'Klart du skal bruke begge. Det er dette som er valfridom.'
		},
		{
			text: 'Kva for eitt av desse verba skal eigentleg ende på e, og ikkje a, ifølgje lista til Språkrådet?',
			options: ['apa', 'aka', 'ana', 'ada'],
			correct: 3,
			explanation:
				'Ada. Ikkje spør kvifor. Språkrådet har ei liste, og på den lista står det ikkje «ada».'
		},
		{
			text: 'Kva er objektsforma av "han" på nynorsk?',
			options: ['honom', 'ham', 'han', 'hen'],
			correct: 2,
			explanation:
				'Han er han, uansett om han er subjekt eller objekt. Nynorsk sparer inn der han kan.'
		},
		{
			text: 'Kva er fleirtal av "liten" på nynorsk?',
			options: ['litene', 'små', 'litne', 'liten'],
			correct: 1,
			explanation: 'Små. Sjølvsagt. Kvifor skulle fleirtal av "liten" ha noko med "liten" å gjere?'
		},
		{
			text: 'Kva er fleirtal av "gås" på nynorsk?',
			options: ['gåser', 'gåsar', 'gjæser', 'gjess'],
			correct: 2,
			explanation: 'Kva skal ein seie...'
		},
		{
			text: 'Kva er fleirtal av "ku" på nynorsk?',
			options: ['kuer', 'kyr', 'kuar', 'kur'],
			correct: 1,
			explanation: 'Kyr. Ikkje kuer, ikkje kuar. Berre kyr. Nynorsk er eit vakkert språk.'
		},
		{
			text: 'Kva for eitt av desse orda har same form i eintal og fleirtal på nynorsk?',
			options: ['barn', 'bil', 'bok', 'gutt'],
			correct: 0,
			explanation:
				'Eit barn, fleire barn. Enkelt for ein gong skuld, men berre fordi regelen er heilt fråverande.'
		},
		{
			text: 'Kva gjer nynorsk når eit ord har tre valfrie former?',
			options: [
				'Godkjenner alle tre og ferdig med det',
				'Vel éi form og forkastar dei andre',
				'Legg til ei fjerde',
				'Slår saman formene'
			],
			correct: 2,
			explanation: 'Den tykte eg faktisk var litt gøy (det seier ganske mykje om humoren min).'
		},
		{
			text: 'Kva er komparativ av god på nynorsk?',
			options: ['godare', 'betre', 'godslig', 'meir god'],
			correct: 1,
			explanation: 'Betre. Har ingenting med god å gjere. Valfritt? Nei. Berre betre.'
		},
		{
			text: 'Kva er den einaste regelen i nynorsk som ikkje har eit unntak?',
			options: [
				'At hokjønnsord får -a i bunden form eintal',
				'At unntaket definerer regelen',
				'At Ivar Aasen alltid har rett',
				'Det finst ingen slik regel'
			],
			correct: 3,
			explanation: 'Nettopp. Til og med regelen om at alle reglar har eit unntak har eit unntak.'
		},
		{
			text: 'Kva er forskjellen på eit unntak og ein feil i nynorsk?',
			options: [
				'Ingen',
				'Unntaket står i ordboka',
				'Feilen blir retta',
				'Ein feil er berre eit udokumentert unntak.'
			],
			correct: 3,
			explanation: 'Det tykte eg var ganske filosofisk.'
		},
		{
			text: 'Kva er fleirtal av "bror" på nynorsk?',
			options: ['brorar - brorane', 'brør - brørne', 'brødrer - brødrene', 'brødrar - brødrane'],
			correct: 1,
			explanation: 'Ingen kommentar'
		},
		{
			text: 'Kva gjer nynorsk med eit ord som berre har éi form?',
			options: ['Godtek det som det er', 'Finn opp ei til', 'Gjer det forbode', 'Spør Språkrådet'],
			correct: 1,
			explanation: 'Kvifor nøye seg med éi når ein kan ha to?'
		},
		{
			text: 'Kven fann opp nynorsk?',
			options: ['Ivar Aasen', 'Språkrådet', 'Kine', 'Den norske staten'],
			correct: 0,
			explanation:
				'Ivar Aasen samla dialektar og bygde eit skriftspråk av dei. Resten er historie..................og unntak.'
		}
	];

	function shuffleArray(array) {
		const shuffled = [...array];
		for (let i = shuffled.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
		}
		return shuffled;
	}

	function prepareQuestions() {
		return rawQuestions.map((question) => {
			const optionsWithIndices = question.options.map((option, index) => ({
				text: option,
				originalIndex: index
			}));

			const shuffledOptions = shuffleArray(optionsWithIndices);

			const newCorrectIndex = shuffledOptions.findIndex(
				(option) => option.originalIndex === question.correct
			);

			return {
				...question,
				options: shuffledOptions.map((option) => option.text),
				correct: newCorrectIndex
			};
		});
	}

	let screen = $state('start');
	let questions = $state([]);
	let currentQuestionIndex = $state(0);
	let score = $state(0);
	let answered = $state(false);
	let chosenAnswer = $state(null);

	const currentQuestion = $derived(questions[currentQuestionIndex]);
	const percentage = $derived(
		questions.length === 0 ? 0 : Math.round((score / questions.length) * 100)
	);
	const progressPercent = $derived(
		questions.length === 0 ? 0 : ((currentQuestionIndex + 1) / questions.length) * 100
	);
	const resultMessage = $derived.by(() => {
		if (percentage >= 80) return 'Det er bekymringsverdig kor god du er på nynorsk.';
		if (percentage >= 50)
			return 'Bra jobba! No står det berre att å spørja seg sjølv kvifor ein veit så mykje om nynorsk.';
		return 'Du ville ha fått ein høgare poengsum ved å gjette heilt tilfeldig';
	});

	function startQuiz() {
		if (questions.length === 0) {
			questions = prepareQuestions();
		}
		currentQuestionIndex = 0;
		score = 0;
		showQuestion();
		screen = 'quiz';
	}

	function showQuestion() {
		answered = false;
		chosenAnswer = null;
	}

	function selectOption(index) {
		if (answered) return;

		answered = true;
		chosenAnswer = index;

		if (index === currentQuestion.correct) {
			score++;
		}
	}

	function nextQuestion() {
		currentQuestionIndex++;
		if (currentQuestionIndex < questions.length) {
			showQuestion();
		} else {
			showResults();
		}
	}

	function showResults() {
		screen = 'results';
	}

	function goHome() {
		screen = 'start';
	}

	function optionClasses(index) {
		const base = 'rounded-md border transition-colors duration-150';

		if (!answered) {
			return `${base} border-ink/15 bg-white/40 hover:border-ink/45 hover:bg-white/80`;
		}

		if (index === currentQuestion.correct) {
			return `${base} border-green bg-green/5`;
		}

		if (index === chosenAnswer) {
			return `${base} border-red bg-red/5`;
		}

		return `${base} border-ink/10 opacity-50`;
	}
</script>

<svelte:head>
	<title>Nynorskquizen</title>
	<link rel="icon" href="https://fav.farm/🇳🇴" />
</svelte:head>

<div class="flex min-h-dvh justify-center bg-desk p-3 sm:p-6" aria-live="polite">
	<main
		class="flex w-full max-w-3xl flex-col border border-ink/15 bg-paper px-5 pt-5 shadow-[5px_5px_0_rgba(38,35,29,0.06)] sm:px-10 sm:pt-7"
	>
		<header class="flex items-center border-b border-ink/15 pb-3">
			<button
				type="button"
				class="flex cursor-pointer items-center gap-2 rounded-sm font-serif text-lg font-semibold tracking-tight transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red"
				onclick={goHome}
				title="Tilbake til start"
			>
				<img src="https://fav.farm/🇳🇴" alt="" class="h-5 w-5 shrink-0" aria-hidden="true" />
				nynorsk.wtf
			</button>
		</header>

		{#if screen === 'start'}
			<section class="flex flex-1 flex-col py-10 md:py-12">
				<div class="my-auto grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_190px] md:gap-14">
					<figure class="order-1 mx-auto w-32 md:order-2 md:w-44">
						<img
							src="/images/ivar-aasen.jpg"
							width="500"
							height="554"
							alt="Portrett av Ivar Aasen"
							class="w-full border border-ink/20 bg-white p-1.5"
						/>
						<figcaption
							class="mt-2.5 text-center font-serif text-xs leading-snug text-ink/55 italic"
						>
							Ivar Aasen (1813–1896)
						</figcaption>
					</figure>

					<div
						class="order-2 flex flex-col items-center text-center md:order-1 md:items-start md:text-left"
					>
						<h1
							class="max-w-xl font-serif text-[clamp(2.5rem,8vw,4.25rem)] leading-[1.05] font-semibold tracking-tight text-balance"
						>
							Nynorsk er <em class="text-red">enkelt</em>
						</h1>
						<p class="mt-5 max-w-lg font-serif text-lg text-balance text-ink/65 italic md:text-xl">
							Nynorsk er eit skriftspråk med standardiserte reglar og einsarta grammatikk.
						</p>
						<button
							class="mt-8 cursor-pointer rounded-md bg-red px-7 py-3.5 text-base font-semibold text-paper transition-colors hover:bg-red-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red md:text-lg"
							onclick={startQuiz}
						>
							Byrje quizen
						</button>
					</div>
				</div>
			</section>
		{:else if screen === 'quiz' && currentQuestion}
			<section class="flex flex-1 flex-col py-8 md:py-10">
				<div class="mx-auto w-full max-w-2xl">
					<div class="flex items-baseline justify-between text-sm text-ink/60 md:text-base">
						<span>Spørsmål {currentQuestionIndex + 1} av {questions.length}</span>
					</div>
					<div class="mt-2 h-1.5 w-full overflow-hidden bg-ink/10">
						<div
							class="h-full bg-red transition-[width] duration-300 ease-out"
							style="width: {progressPercent}%"
						></div>
					</div>

					<h2 class="mt-9 font-serif text-2xl leading-snug font-medium text-balance md:text-3xl">
						{currentQuestion.text}
					</h2>

					<ul class="mt-8 flex flex-col gap-2.5">
						{#each currentQuestion.options as option, index}
							<li class={optionClasses(index)}>
								<button
									class="flex w-full cursor-pointer items-center gap-3 rounded-md px-4 py-3.5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-red md:py-4"
									disabled={answered}
									onclick={() => selectOption(index)}
								>
									<span class="w-5 shrink-0 font-serif text-base text-ink/45 md:text-lg"
										>{index + 1}.</span
									>
									<span class="min-w-0 flex-1 text-base font-medium wrap-break-word md:text-lg">
										{option}
									</span>
									{#if answered && index === currentQuestion.correct}
										<span class="shrink-0 font-serif text-green" aria-hidden="true">✓</span>
									{:else if answered && index === chosenAnswer}
										<span class="shrink-0 font-serif text-red" aria-hidden="true">✕</span>
									{/if}
								</button>
							</li>
						{/each}
					</ul>

					{#if answered}
						<div
							class={`mt-5 border-l-2 py-1 pl-4 font-serif text-base text-ink/75 italic md:text-lg ${chosenAnswer === currentQuestion.correct ? 'border-green' : 'border-red'}`}
						>
							<p>{@html currentQuestion.explanation}</p>
						</div>
					{/if}

					<div class="mt-6 flex justify-end">
						<button
							class="w-full cursor-pointer rounded-md bg-ink px-6 py-3 text-base font-semibold text-paper transition-colors hover:bg-ink/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red sm:w-auto"
							class:invisible={!answered}
							onclick={nextQuestion}
						>
							{currentQuestionIndex === questions.length - 1 ? 'Sjå resultatet' : 'Neste spørsmål'}
						</button>
					</div>
				</div>
			</section>
		{:else if screen === 'results'}
			<section class="flex flex-1 flex-col py-10 md:py-12">
				<div
					class="my-auto flex w-full max-w-xl flex-col items-center text-center md:items-start md:text-left"
				>
					<h2 class="font-serif text-4xl font-semibold tracking-tight md:text-5xl">
						Du overlevde!
					</h2>
					<p
						class="mt-6 font-serif text-6xl leading-none font-semibold lining-nums tabular-nums md:text-7xl"
					>
						{score}<span class="text-ink/35">/{questions.length}</span>
					</p>
					<p class="mt-4 text-sm text-ink/50">{percentage} % rett</p>
					<p class="mt-5 max-w-md font-serif text-lg text-balance text-ink/70 italic md:text-xl">
						{resultMessage}
					</p>
					<button
						class="mt-8 cursor-pointer rounded-md border border-ink/25 px-6 py-3 text-base font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red"
						onclick={startQuiz}
					>
						Ta quizen på nytt
					</button>
				</div>
			</section>
		{/if}

		<footer
			class="mt-auto flex items-center justify-center border-t border-ink/10 pt-5 pb-6 text-center font-serif text-sm text-ink/45 italic sm:pt-7 sm:pb-8"
		>
			Manifestert med blod, sveitte og tårer av Albert
		</footer>
	</main>
</div>
