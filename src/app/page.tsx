export default function Home() {
  const trueFalseQuestions = 9;
  const trueFalseAnswerPatterns = 2 ** trueFalseQuestions;

  const multipleChoiceQuestions = 5;
  const optionsPerQuestion = 4;
  const incorrectOptionsPerQuestion = optionsPerQuestion - 1;

  const multipleChoiceTotal = optionsPerQuestion ** multipleChoiceQuestions;
  const multipleChoiceAllWrong =
    incorrectOptionsPerQuestion ** multipleChoiceQuestions;

  const scenarios = [
    {
      title: "True–False Test",
      details: [
        `Each of the ${trueFalseQuestions} questions has 2 choices (True or False).`,
        `Number of answer patterns: 2^${trueFalseQuestions} = ${trueFalseAnswerPatterns.toLocaleString()}.`,
      ],
      result: trueFalseAnswerPatterns.toLocaleString(),
    },
    {
      title: "Multiple-Choice Test (One Answer Per Question)",
      details: [
        `${multipleChoiceQuestions} questions`,
        `${optionsPerQuestion} choices per question`,
        `Total answer sheets: ${optionsPerQuestion}^${multipleChoiceQuestions} = ${multipleChoiceTotal.toLocaleString()}.`,
      ],
      result: multipleChoiceTotal.toLocaleString(),
    },
    {
      title: "Multiple-Choice Test (All Answers Wrong)",
      details: [
        `${incorrectOptionsPerQuestion} wrong choices per question`,
        `Total all-wrong combinations: ${incorrectOptionsPerQuestion}^${multipleChoiceQuestions} = ${multipleChoiceAllWrong.toLocaleString()}.`,
      ],
      result: multipleChoiceAllWrong.toLocaleString(),
    },
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      <main className="w-full max-w-3xl rounded-2xl border border-white/10 bg-white/10 p-10 text-white shadow-2xl backdrop-blur">
        <header className="mb-10 space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300">
            Counting Principles
          </p>
          <h1 className="text-3xl font-semibold leading-snug sm:text-4xl">
            Answer Pattern Counts for Test Scenarios
          </h1>
          <p className="text-lg text-slate-200">
            Combinations of answers are found by multiplying the number of
            choices available for each independent question.
          </p>
        </header>

        <section className="grid gap-6">
          {scenarios.map((scenario) => (
            <article
              key={scenario.title}
              className="rounded-xl border border-white/10 bg-slate-950/60 p-6 shadow-lg"
            >
              <h2 className="text-2xl font-semibold text-sky-200">
                {scenario.title}
              </h2>
              <ul className="mt-4 space-y-2 text-slate-200">
                {scenario.details.map((detail) => (
                  <li key={detail} className="leading-relaxed">
                    {detail}
                  </li>
                ))}
              </ul>
              <p className="mt-6 inline-flex items-baseline gap-3 rounded-lg bg-white/10 px-4 py-2 text-lg font-semibold text-white">
                <span className="text-sm font-medium uppercase tracking-wide text-sky-300">
                  Total:
                </span>
                <span>{scenario.result}</span>
              </p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
