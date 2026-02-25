import { useState } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const UNITS = [
  {
    id: 1,
    title: "One-Variable Data",
    emoji: "📊",
    color: "#e85d4a",
    weight: "15–23%",
    description: "Explore distributions, summary statistics, and the normal distribution.",
    concepts: [
      {
        term: "Mean",
        definition: "The arithmetic average of all data values. Sensitive to outliers.",
        formula: "x̄ = Σx / n",
        example: "Data: 2, 4, 6, 8, 10 → Mean = 30/5 = 6",
      },
      {
        term: "Median",
        definition: "The middle value when data is ordered. Resistant to outliers.",
        formula: "Middle value (or avg of two middle values)",
        example: "Data: 1, 3, 5, 7, 9 → Median = 5",
      },
      {
        term: "Standard Deviation",
        definition: "Measures how spread out data values are from the mean. Larger = more spread.",
        formula: "s = √[Σ(xᵢ - x̄)² / (n-1)]",
        example: "A class with s=15 on a test has more score variation than one with s=5",
      },
      {
        term: "IQR (Interquartile Range)",
        definition: "The range of the middle 50% of data. IQR = Q3 – Q1. Resistant to outliers.",
        formula: "IQR = Q3 − Q1",
        example: "Q1=20, Q3=50 → IQR = 30",
      },
      {
        term: "Outlier Rule (1.5×IQR)",
        definition: "A data point is an outlier if it falls more than 1.5×IQR below Q1 or above Q3.",
        formula: "Outlier if x < Q1 – 1.5·IQR  OR  x > Q3 + 1.5·IQR",
        example: "Q1=10, Q3=30, IQR=20 → outliers below −20 or above 60",
      },
      {
        term: "Normal Distribution",
        definition: "A symmetric, bell-shaped distribution defined by its mean and standard deviation.",
        formula: "68% within 1σ, 95% within 2σ, 99.7% within 3σ",
        example: "Heights of adults often follow a normal distribution",
      },
      {
        term: "z-score",
        definition: "How many standard deviations a value is from the mean.",
        formula: "z = (x − μ) / σ",
        example: "x=75, μ=70, σ=5 → z = (75−70)/5 = 1.0",
      },
      {
        term: "Percentile",
        definition: "The percentage of data values that fall at or below a given value.",
        formula: "Use z-table or normalcdf on calculator",
        example: "A z-score of 1.0 corresponds to the 84th percentile",
      },
    ],
    flashcards: [
      { q: "What measures are resistant to outliers?", a: "Median and IQR are resistant. Mean and standard deviation are NOT." },
      { q: "What does a z-score of −2.5 mean?", a: "The value is 2.5 standard deviations BELOW the mean." },
      { q: "Describe the 68-95-99.7 rule.", a: "In a normal distribution: 68% of data within 1σ, 95% within 2σ, and 99.7% within 3σ of the mean." },
      { q: "How do you identify an outlier using the IQR method?", a: "Calculate Q1 − 1.5·IQR and Q3 + 1.5·IQR. Any value outside this range is an outlier." },
      { q: "What is a skewed right distribution?", a: "Most data is on the left; the tail extends to the right. Mean > Median." },
    ],
  },
  {
    id: 2,
    title: "Two-Variable Data",
    emoji: "📈",
    color: "#f0a500",
    weight: "5–7%",
    description: "Scatterplots, correlation, and linear regression.",
    concepts: [
      {
        term: "Correlation Coefficient (r)",
        definition: "Measures the strength and direction of a linear relationship. Always between −1 and 1.",
        formula: "-1 ≤ r ≤ 1",
        example: "r = 0.95 → strong positive linear relationship",
      },
      {
        term: "Least-Squares Regression Line (LSRL)",
        definition: "The line that minimizes the sum of squared residuals (vertical distances).",
        formula: "ŷ = a + bx, where b = r·(sy/sx)",
        example: "ŷ = 2.3 + 0.8x means for each 1 unit increase in x, ŷ increases by 0.8",
      },
      {
        term: "Residual",
        definition: "The difference between an observed y-value and the predicted ŷ-value.",
        formula: "residual = y − ŷ",
        example: "Predicted: 50, Actual: 55 → residual = +5 (actual is above the line)",
      },
      {
        term: "Coefficient of Determination (r²)",
        definition: "The proportion of variation in y explained by the linear relationship with x.",
        formula: "r² = (correlation r)²",
        example: "r = 0.8 → r² = 0.64 → 64% of variation in y is explained by x",
      },
      {
        term: "Extrapolation",
        definition: "Using the regression line to predict outside the range of x data. Unreliable!",
        formula: "Avoid predicting beyond observed x values",
        example: "Using a height/weight regression from teens to predict adult weights = extrapolation",
      },
    ],
    flashcards: [
      { q: "What does r² = 0.81 mean in context?", a: "81% of the variation in the response variable is explained by its linear relationship with the explanatory variable." },
      { q: "What is a residual plot used for?", a: "To check whether a linear model is appropriate. Look for random scatter — patterns suggest the model is not linear." },
      { q: "Does a high correlation mean causation?", a: "NO! Correlation never proves causation. There could be confounding variables or common causes." },
      { q: "What is the slope of the LSRL interpreted as?", a: "For each 1-unit increase in x, the predicted y increases/decreases by [slope] units." },
    ],
  },
  {
    id: 3,
    title: "Data Collection",
    emoji: "🔬",
    color: "#4caf7d",
    weight: "12–15%",
    description: "Sampling methods, experimental design, and observational studies.",
    concepts: [
      {
        term: "Simple Random Sample (SRS)",
        definition: "Every possible sample of size n has an equal chance of being selected.",
        formula: "Use random number table or calculator randInt()",
        example: "Drawing names from a hat (if done correctly)",
      },
      {
        term: "Stratified Random Sample",
        definition: "Divide population into groups (strata), then SRS from each group.",
        formula: "n from each stratum (proportional or equal)",
        example: "Sample 10 freshmen, 10 sophomores, 10 juniors, 10 seniors",
      },
      {
        term: "Cluster Sample",
        definition: "Randomly select entire groups (clusters), then sample all members in those clusters.",
        formula: "Randomly pick clusters → sample everyone in chosen clusters",
        example: "Randomly select 5 classrooms and survey all students in those rooms",
      },
      {
        term: "Observational Study vs. Experiment",
        definition: "Observational: researcher observes without interfering. Experiment: researcher deliberately applies treatments.",
        formula: "Only experiments can establish causation",
        example: "Watching what people eat = observational; giving one group a drug = experiment",
      },
      {
        term: "Confounding Variable",
        definition: "A variable that is related to both the explanatory variable and the response variable, making it hard to determine causation.",
        formula: "Control for confounders using randomization",
        example: "Ice cream sales and drowning rates are correlated — confounding variable is hot weather",
      },
      {
        term: "Bias in Sampling",
        definition: "Systematic error that consistently favors certain outcomes. Types: voluntary response, convenience, undercoverage, nonresponse.",
        formula: "Avoid through randomization and careful design",
        example: "Online polls = voluntary response bias (strong opinions more likely to respond)",
      },
    ],
    flashcards: [
      { q: "What is the key difference between an experiment and an observational study?", a: "In an experiment, the researcher assigns treatments. Only experiments can establish cause-and-effect." },
      { q: "What are the three principles of experimental design?", a: "Control (hold extraneous variables constant), Randomization (assign treatments randomly), Replication (use enough subjects)." },
      { q: "What is a double-blind experiment?", a: "Neither the subjects nor those measuring outcomes know who received which treatment. Reduces placebo effect and measurement bias." },
      { q: "What is voluntary response bias?", a: "People choose whether to participate, so those with strong opinions are overrepresented." },
      { q: "What is a block design?", a: "Group subjects into blocks (similar characteristics), then randomize treatments within each block. Reduces variability." },
    ],
  },
  {
    id: 4,
    title: "Probability & Random Variables",
    emoji: "🎲",
    color: "#7b5ea7",
    weight: "10–20%",
    description: "Probability rules, random variables, and distributions.",
    concepts: [
      {
        term: "Basic Probability Rules",
        definition: "P(A) = probability that event A occurs. Always between 0 and 1.",
        formula: "P(Aᶜ) = 1 − P(A)  |  P(A or B) = P(A) + P(B) − P(A and B)",
        example: "P(not rain) = 1 − P(rain) = 1 − 0.3 = 0.7",
      },
      {
        term: "Independent Events",
        definition: "Two events are independent if knowing one occurred doesn't change the probability of the other.",
        formula: "P(A and B) = P(A) × P(B) if independent",
        example: "Flipping a coin twice — the outcomes are independent",
      },
      {
        term: "Conditional Probability",
        definition: "The probability of event A given that event B has already occurred.",
        formula: "P(A|B) = P(A and B) / P(B)",
        example: "P(rain today | it rained yesterday) might be higher than P(rain today)",
      },
      {
        term: "Expected Value E(X)",
        definition: "The long-run average outcome of a random variable.",
        formula: "E(X) = Σ[xᵢ · P(xᵢ)]",
        example: "Roll a die: E(X) = 1(1/6)+2(1/6)+...+6(1/6) = 3.5",
      },
      {
        term: "Binomial Distribution",
        definition: "Counts successes in n fixed independent trials with probability p of success.",
        formula: "P(X=k) = C(n,k)·pᵏ·(1-p)ⁿ⁻ᵏ, μ=np, σ=√(np(1-p))",
        example: "Flipping a fair coin 10 times, P(exactly 7 heads)",
      },
    ],
    flashcards: [
      { q: "What are the conditions for a binomial distribution? (BINS)", a: "Binary (S/F), Independent trials, Number fixed in advance, Same probability p each trial." },
      { q: "What is the mean of a binomial distribution?", a: "μ = np (n = number of trials, p = probability of success)" },
      { q: "What does mutually exclusive mean?", a: "Two events cannot both occur. P(A and B) = 0. Note: mutually exclusive events are NOT independent (unless P=0)." },
      { q: "What is the Law of Large Numbers?", a: "As the number of trials increases, the sample proportion gets closer to the true probability." },
    ],
  },
  {
    id: 5,
    title: "Sampling Distributions",
    emoji: "🔔",
    color: "#2196b0",
    weight: "7–12%",
    description: "Distribution of sample statistics and the Central Limit Theorem.",
    concepts: [
      {
        term: "Sampling Distribution",
        definition: "The distribution of a statistic (like x̄ or p̂) computed from all possible samples of size n.",
        formula: "Describes long-run behavior of a statistic",
        example: "If you repeated a poll of 100 people many times, p̂ values form a sampling distribution",
      },
      {
        term: "Central Limit Theorem (CLT)",
        definition: "For large enough n, the sampling distribution of x̄ is approximately normal, regardless of the population shape.",
        formula: "n ≥ 30 (general rule), or n ≥ 15 if population is roughly symmetric",
        example: "Even if test scores are skewed, the average of 50 students will be roughly normal",
      },
      {
        term: "Standard Error",
        definition: "The standard deviation of a sampling distribution — measures how much a statistic varies from sample to sample.",
        formula: "SE(x̄) = σ/√n  |  SE(p̂) = √(p(1-p)/n)",
        example: "Larger n → smaller SE → more precise estimates",
      },
    ],
    flashcards: [
      { q: "What does the Central Limit Theorem say?", a: "For large n, the sampling distribution of x̄ is approximately Normal with mean μ and SD = σ/√n." },
      { q: "How does increasing sample size affect the sampling distribution?", a: "It reduces the standard error (SE), making estimates more precise. Shape becomes more normal." },
      { q: "What is the 10% condition?", a: "For sampling without replacement, the sample must be less than 10% of the population for independence to hold." },
      { q: "What conditions allow p̂ to be approximately normal?", a: "np ≥ 10 and n(1-p) ≥ 10 (Large Counts condition)." },
    ],
  },
  {
    id: 6,
    title: "Inference for Proportions",
    emoji: "⚖️",
    color: "#e85d4a",
    weight: "12–15%",
    description: "Confidence intervals and significance tests for one and two proportions.",
    concepts: [
      {
        term: "Confidence Interval (CI)",
        definition: "A range of plausible values for a parameter. Interpreted as capturing the true parameter a certain % of the time in repeated sampling.",
        formula: "statistic ± z* · SE",
        example: "'We are 95% confident the true proportion is between 0.42 and 0.58'",
      },
      {
        term: "Margin of Error",
        definition: "Half the width of a confidence interval. Controls how precise the estimate is.",
        formula: "ME = z* · SE  |  Reduce ME by increasing n",
        example: "To cut ME in half, multiply n by 4",
      },
      {
        term: "Hypothesis Test Steps",
        definition: "State hypotheses → Check conditions → Calculate test statistic → Find p-value → Make conclusion.",
        formula: "H₀: p = p₀  vs  Hₐ: p ≠ p₀ (or < or >)",
        example: "Is the coin fair? H₀: p=0.5, Hₐ: p≠0.5",
      },
      {
        term: "p-value",
        definition: "The probability of getting a result as extreme or more extreme than observed, assuming H₀ is true.",
        formula: "Small p-value → evidence against H₀",
        example: "p-value = 0.03 < α = 0.05 → reject H₀",
      },
      {
        term: "Type I & Type II Errors",
        definition: "Type I: Reject H₀ when it's true (α). Type II: Fail to reject H₀ when it's false (β).",
        formula: "Power = 1 − β (probability of correctly rejecting false H₀)",
        example: "Convicting an innocent person = Type I. Acquitting a guilty person = Type II.",
      },
    ],
    flashcards: [
      { q: "Correct interpretation of a 95% confidence interval?", a: "We are 95% confident the true population parameter lies within this interval. (NOT: 95% chance the parameter is in this interval.)" },
      { q: "What does a small p-value tell you?", a: "Strong evidence against the null hypothesis. If p-value < α, reject H₀." },
      { q: "What is the significance level α?", a: "The threshold for p-values. If p-value ≤ α, we reject H₀. Commonly α = 0.05." },
      { q: "How do you increase power of a test?", a: "Increase sample size, increase α, or the true parameter is farther from H₀." },
      { q: "What is a Type I error?", a: "Rejecting H₀ when it is actually true. Probability = α (the significance level)." },
    ],
  },
  {
    id: 7,
    title: "Inference for Means",
    emoji: "📐",
    color: "#f0a500",
    weight: "10–18%",
    description: "t-procedures for one sample, paired samples, and two independent samples.",
    concepts: [
      {
        term: "t-distribution",
        definition: "Used when σ is unknown and estimated by s. Has heavier tails than normal. Degrees of freedom = n−1.",
        formula: "t = (x̄ − μ₀) / (s/√n)",
        example: "Testing if the mean of a sample of 20 students differs from the national average",
      },
      {
        term: "One-Sample t-Test",
        definition: "Tests whether the population mean equals a specified value.",
        formula: "t = (x̄ − μ₀) / (s/√n), df = n−1",
        example: "Does the mean battery life of a new phone differ from 10 hours?",
      },
      {
        term: "Paired t-Test",
        definition: "Used when two measurements come from the same subjects (before/after, matched pairs).",
        formula: "Compute differences d = x₁ − x₂, then do one-sample t on d",
        example: "Blood pressure before and after a medication for the same patients",
      },
      {
        term: "Two-Sample t-Test",
        definition: "Compares means of two independent groups.",
        formula: "t = (x̄₁ − x̄₂) / √(s₁²/n₁ + s₂²/n₂)",
        example: "Do boys and girls differ on average SAT score?",
      },
    ],
    flashcards: [
      { q: "When do you use a t-test vs. z-test for means?", a: "Always use t when the population σ is unknown (which is almost always). Use z only if σ is known." },
      { q: "What conditions are needed for t-procedures?", a: "Random sample, independence (10% condition), and Normal/Large Sample condition (n≥30, or roughly normal population, or no strong skew/outliers)." },
      { q: "What's the difference between paired and two-sample tests?", a: "Paired: measurements linked (same subject). Two-sample: two separate, independent groups." },
      { q: "How do you find degrees of freedom for a one-sample t-test?", a: "df = n − 1" },
    ],
  },
  {
    id: 8,
    title: "Chi-Square Tests",
    emoji: "🔲",
    color: "#4caf7d",
    weight: "2–5%",
    description: "Goodness of fit tests and tests for independence/homogeneity.",
    concepts: [
      {
        term: "Chi-Square Goodness of Fit",
        definition: "Tests if observed categorical data matches an expected distribution.",
        formula: "χ² = Σ (observed − expected)² / expected",
        example: "Is a die fair? Compare observed rolls to expected 1/6 each",
      },
      {
        term: "Chi-Square Test for Independence",
        definition: "Tests if two categorical variables are independent using a two-way table.",
        formula: "Expected cell = (row total × column total) / grand total",
        example: "Is political party associated with opinions on a policy?",
      },
      {
        term: "Chi-Square Test for Homogeneity",
        definition: "Tests if two or more populations have the same distribution of a categorical variable.",
        formula: "Same formula as independence test, but samples come from different groups",
        example: "Do males and females have the same distribution of preferred music genre?",
      },
    ],
    flashcards: [
      { q: "What condition must expected counts satisfy for chi-square tests?", a: "All expected counts must be ≥ 5." },
      { q: "How are the independence and homogeneity chi-square tests different?", a: "Independence: one sample, testing association between two variables. Homogeneity: multiple samples, testing if distributions are the same." },
      { q: "What are the degrees of freedom for a 3×4 two-way table?", a: "df = (rows − 1)(columns − 1) = (3−1)(4−1) = 2×3 = 6" },
    ],
  },
  {
    id: 9,
    title: "Inference for Slopes",
    emoji: "📉",
    color: "#7b5ea7",
    weight: "3–6%",
    description: "Confidence intervals and tests for the slope of a regression line.",
    concepts: [
      {
        term: "Slope of Regression (b₁)",
        definition: "The sample slope is an estimate of the true population slope β₁.",
        formula: "b₁ = r · (sy/sx)",
        example: "A sample of data gives b₁=2.3, but the true β₁ is unknown",
      },
      {
        term: "t-test for Slope",
        definition: "Tests if there is a significant linear relationship (H₀: β₁ = 0 vs Hₐ: β₁ ≠ 0).",
        formula: "t = b₁ / SEb₁, df = n−2",
        example: "Is there significant evidence of a linear relationship between study time and grade?",
      },
    ],
    flashcards: [
      { q: "What does H₀: β₁ = 0 mean?", a: "The null hypothesis says there is NO linear relationship between x and y." },
      { q: "What are degrees of freedom for a test for slope?", a: "df = n − 2" },
      { q: "What conditions are needed for inference on slope?", a: "Linear relationship, independent observations, Normal residuals, Equal variance (residuals have constant spread), Random sample." },
    ],
  },
];

// ─── QUIZ DATA ────────────────────────────────────────────────────────────────
const QUIZ_QUESTIONS = [
  { q: "A distribution where mean > median is typically...", options: ["Symmetric", "Skewed left", "Skewed right", "Uniform"], answer: 2 },
  { q: "If r = −0.9, this indicates...", options: ["No relationship", "Weak positive", "Strong negative linear", "Weak negative linear"], answer: 2 },
  { q: "Which sampling method divides population into groups and samples ALL members of randomly chosen groups?", options: ["Stratified", "Cluster", "Systematic", "Convenience"], answer: 1 },
  { q: "The p-value in a hypothesis test represents...", options: ["The probability H₀ is true", "P(result as extreme or more | H₀ is true)", "The probability Hₐ is true", "The significance level α"], answer: 1 },
  { q: "For a binomial distribution, what is the mean?", options: ["np(1-p)", "√(np(1-p))", "np", "n/p"], answer: 2 },
  { q: "A 95% confidence interval means...", options: ["95% of data is in the interval", "There's a 95% chance the parameter is in this interval", "Method captures true parameter 95% of the time in repeated samples", "p-value < 0.05"], answer: 2 },
  { q: "Type I error is...", options: ["Failing to reject a false H₀", "Rejecting a true H₀", "α = 0.01 only", "Used in chi-square tests only"], answer: 1 },
  { q: "The Central Limit Theorem applies when...", options: ["Population is normal", "n ≥ 30 (generally)", "Standard deviation is known", "Sampling with replacement"], answer: 1 },
  { q: "Residuals in regression should ideally show...", options: ["A clear pattern", "Increasing spread", "Random scatter around zero", "A curved trend"], answer: 2 },
  { q: "Expected counts in chi-square tests must be...", options: ["At least 1", "At least 5", "At least 10", "At least 30"], answer: 1 },
];

// ─── COMPONENT ────────────────────────────────────────────────────────────────

export default function APStatsApp() {
  const [view, setView] = useState("home"); // home | unit | flashcards | quiz
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizSelected, setQuizSelected] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [conceptExpanded, setConceptExpanded] = useState(null);

  const unit = selectedUnit !== null ? UNITS[selectedUnit] : null;

  const resetFlashcards = () => {
    setCardIndex(0);
    setCardFlipped(false);
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setQuizSelected(null);
    setQuizScore(0);
    setQuizDone(false);
    setQuizAnswered(false);
  };

  const handleQuizAnswer = (idx) => {
    if (quizAnswered) return;
    setQuizSelected(idx);
    setQuizAnswered(true);
    if (idx === QUIZ_QUESTIONS[quizIndex].answer) setQuizScore(s => s + 1);
  };

  const nextQuizQuestion = () => {
    if (quizIndex + 1 >= QUIZ_QUESTIONS.length) {
      setQuizDone(true);
    } else {
      setQuizIndex(i => i + 1);
      setQuizSelected(null);
      setQuizAnswered(false);
    }
  };

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0f0f14; }
    .app {
      min-height: 100vh;
      background: #0f0f14;
      color: #f0ede8;
      font-family: 'DM Sans', sans-serif;
      font-size: 15px;
      line-height: 1.6;
    }
    .header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 18px 24px;
      border-bottom: 1px solid #1e1e2e;
      background: #0a0a10;
    }
    .header-logo {
      font-family: 'DM Serif Display', serif;
      font-size: 1.4rem;
      letter-spacing: -0.5px;
    }
    .header-logo span { color: #e85d4a; }
    .back-btn {
      background: #1e1e2e; border: none; color: #b0adb8;
      padding: 7px 16px; border-radius: 20px; cursor: pointer;
      font-family: 'DM Sans', sans-serif; font-size: 14px;
      transition: background 0.2s;
    }
    .back-btn:hover { background: #2a2a3e; color: #f0ede8; }
    .nav-tabs {
      display: flex; gap: 6px; padding: 0 24px;
      margin: 20px 0 0;
    }
    .nav-tab {
      background: none; border: 1px solid #1e1e2e;
      color: #888; padding: 8px 18px; border-radius: 20px;
      cursor: pointer; font-family: 'DM Sans', sans-serif; font-size: 13px;
      transition: all 0.2s;
    }
    .nav-tab.active, .nav-tab:hover {
      background: #1e1e2e; color: #f0ede8;
    }
    .nav-tab.active { border-color: var(--unit-color, #e85d4a); color: var(--unit-color, #e85d4a); }
    .container { padding: 24px; max-width: 900px; margin: 0 auto; }
    
    /* HOME */
    .hero { text-align: center; padding: 40px 0 30px; }
    .hero h1 {
      font-family: 'DM Serif Display', serif;
      font-size: 2.8rem; line-height: 1.1;
      margin-bottom: 12px;
    }
    .hero h1 em { color: #e85d4a; font-style: italic; }
    .hero p { color: #888; max-width: 440px; margin: 0 auto; }
    .units-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 14px; margin-top: 30px;
    }
    .unit-card {
      background: #13131c; border: 1px solid #1e1e2e;
      border-radius: 14px; padding: 20px;
      cursor: pointer; transition: all 0.2s;
      position: relative; overflow: hidden;
    }
    .unit-card:hover { transform: translateY(-2px); border-color: var(--uc); }
    .unit-card::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
      background: var(--uc);
    }
    .unit-emoji { font-size: 1.8rem; margin-bottom: 10px; }
    .unit-num { font-size: 11px; color: #555; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 4px; }
    .unit-name { font-weight: 600; font-size: 1rem; margin-bottom: 6px; }
    .unit-weight { font-size: 12px; color: var(--uc); }
    .unit-desc { font-size: 13px; color: #888; margin-top: 8px; line-height: 1.4; }
    
    /* UNIT PAGE */
    .unit-header {
      padding: 24px 24px 0;
      border-bottom: 1px solid #1e1e2e;
      padding-bottom: 0;
    }
    .unit-header-top { display: flex; align-items: center; gap: 14px; margin-bottom: 12px; }
    .unit-big-emoji { font-size: 2.5rem; }
    .unit-title-block h2 {
      font-family: 'DM Serif Display', serif;
      font-size: 1.8rem;
    }
    .unit-title-block .badge {
      display: inline-block; padding: 2px 10px; border-radius: 20px;
      font-size: 12px; font-weight: 500; margin-top: 4px;
      background: color-mix(in srgb, var(--unit-color) 20%, transparent);
      color: var(--unit-color);
      border: 1px solid color-mix(in srgb, var(--unit-color) 40%, transparent);
    }

    /* CONCEPTS */
    .concept-list { display: flex; flex-direction: column; gap: 10px; }
    .concept-card {
      background: #13131c; border: 1px solid #1e1e2e;
      border-radius: 12px; overflow: hidden; cursor: pointer;
      transition: border-color 0.2s;
    }
    .concept-card:hover { border-color: #333; }
    .concept-header {
      padding: 14px 18px;
      display: flex; justify-content: space-between; align-items: center;
    }
    .concept-term { font-weight: 600; font-size: 1rem; }
    .concept-chevron { color: #555; font-size: 12px; transition: transform 0.2s; }
    .concept-chevron.open { transform: rotate(180deg); color: var(--unit-color); }
    .concept-body {
      padding: 0 18px 16px;
      border-top: 1px solid #1e1e2e;
    }
    .concept-body .def { color: #c8c5d0; margin-top: 12px; }
    .concept-formula {
      margin-top: 10px; padding: 8px 14px;
      background: #0a0a10; border-radius: 8px;
      font-family: 'Courier New', monospace; font-size: 13px;
      color: var(--unit-color); border: 1px solid #1e1e2e;
    }
    .concept-example {
      margin-top: 10px; font-size: 13px; color: #777;
    }
    .concept-example strong { color: #555; }

    /* FLASHCARDS */
    .flashcard-container { padding: 24px; }
    .fc-progress { display: flex; gap: 4px; margin-bottom: 24px; }
    .fc-dot {
      height: 4px; flex: 1; border-radius: 2px;
      background: #1e1e2e;
      transition: background 0.3s;
    }
    .fc-dot.done { background: var(--unit-color); }
    .flashcard {
      perspective: 1000px; cursor: pointer;
      height: 260px; position: relative; margin-bottom: 20px;
    }
    .fc-inner {
      width: 100%; height: 100%;
      transform-style: preserve-3d; transition: transform 0.5s;
      position: relative;
    }
    .flashcard.flipped .fc-inner { transform: rotateY(180deg); }
    .fc-face {
      position: absolute; width: 100%; height: 100%;
      backface-visibility: hidden;
      background: #13131c; border: 1px solid #1e1e2e;
      border-radius: 16px; padding: 30px;
      display: flex; flex-direction: column; justify-content: center; align-items: center;
      text-align: center;
    }
    .fc-face.back {
      transform: rotateY(180deg);
      background: color-mix(in srgb, var(--unit-color) 10%, #13131c);
      border-color: color-mix(in srgb, var(--unit-color) 30%, transparent);
    }
    .fc-label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #555; margin-bottom: 16px; }
    .fc-face.back .fc-label { color: var(--unit-color); }
    .fc-q { font-size: 1.2rem; font-weight: 600; line-height: 1.5; }
    .fc-a { font-size: 1rem; color: #d0cdd8; line-height: 1.6; }
    .fc-hint { font-size: 12px; color: #444; margin-top: 16px; }
    .fc-nav { display: flex; gap: 12px; justify-content: center; }
    .fc-btn {
      background: #1e1e2e; border: none; color: #f0ede8;
      padding: 10px 24px; border-radius: 20px; cursor: pointer;
      font-family: 'DM Sans', sans-serif; font-size: 14px;
      transition: background 0.2s;
    }
    .fc-btn:hover { background: #2a2a3e; }
    .fc-btn:disabled { opacity: 0.3; cursor: not-allowed; }
    .fc-btn.primary {
      background: var(--unit-color);
      color: white;
    }
    .fc-btn.primary:hover { filter: brightness(1.15); }
    .fc-count { text-align: center; font-size: 13px; color: #555; margin-bottom: 16px; }

    /* QUIZ */
    .quiz-container { padding: 24px; }
    .quiz-header { margin-bottom: 24px; }
    .quiz-q-num { font-size: 12px; color: #555; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 8px; }
    .quiz-question { font-size: 1.2rem; font-weight: 600; line-height: 1.5; margin-bottom: 20px; }
    .quiz-options { display: flex; flex-direction: column; gap: 10px; }
    .quiz-option {
      background: #13131c; border: 1px solid #1e1e2e;
      border-radius: 10px; padding: 13px 18px;
      cursor: pointer; transition: all 0.2s;
      display: flex; align-items: center; gap: 12px;
    }
    .quiz-option:hover:not(.answered) { border-color: #333; background: #1a1a28; }
    .quiz-option.correct { border-color: #4caf7d; background: rgba(76, 175, 125, 0.1); }
    .quiz-option.wrong { border-color: #e85d4a; background: rgba(232, 93, 74, 0.08); }
    .option-letter {
      width: 26px; height: 26px; border-radius: 50%;
      background: #1e1e2e; display: flex; align-items: center; justify-content: center;
      font-size: 12px; font-weight: 600; flex-shrink: 0;
    }
    .quiz-option.correct .option-letter { background: #4caf7d; color: #0f0f14; }
    .quiz-option.wrong .option-letter { background: #e85d4a; color: white; }
    .quiz-next {
      margin-top: 20px;
      background: #e85d4a; border: none; color: white;
      padding: 12px 28px; border-radius: 20px; cursor: pointer;
      font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 500;
      transition: filter 0.2s;
    }
    .quiz-next:hover { filter: brightness(1.15); }
    .quiz-progress-bar {
      height: 4px; background: #1e1e2e; border-radius: 2px;
      margin-bottom: 24px; overflow: hidden;
    }
    .quiz-progress-fill {
      height: 100%; background: #e85d4a; border-radius: 2px;
      transition: width 0.3s;
    }
    .quiz-done {
      text-align: center; padding: 40px 20px;
    }
    .quiz-score {
      font-family: 'DM Serif Display', serif;
      font-size: 5rem; color: #e85d4a; line-height: 1;
    }
    .quiz-done h3 { font-size: 1.5rem; margin: 12px 0 8px; }
    .quiz-done p { color: #888; }
    .retry-btn {
      margin-top: 24px;
      background: #1e1e2e; border: none; color: #f0ede8;
      padding: 12px 28px; border-radius: 20px; cursor: pointer;
      font-family: 'DM Sans', sans-serif; font-size: 15px;
    }
    .retry-btn:hover { background: #2a2a3e; }

    /* HOME extras */
    .home-actions { display: flex; gap: 12px; justify-content: center; margin-top: 24px; flex-wrap: wrap; }
    .action-card {
      background: #13131c; border: 1px solid #1e1e2e;
      border-radius: 14px; padding: 20px 28px; cursor: pointer;
      transition: all 0.2s; text-align: center; min-width: 160px;
    }
    .action-card:hover { border-color: #e85d4a; background: rgba(232,93,74,0.06); }
    .action-icon { font-size: 1.8rem; margin-bottom: 8px; }
    .action-label { font-weight: 600; font-size: 0.95rem; }
    .action-sub { font-size: 12px; color: #666; margin-top: 3px; }
  `;

  const getScoreMsg = (s) => {
    if (s >= 9) return "Excellent! AP-ready 🎉";
    if (s >= 7) return "Great work! Keep it up 💪";
    if (s >= 5) return "Good start! Review weak areas 📚";
    return "Keep studying — you've got this! 🔥";
  };

  return (
    <div className="app">
      <style>{styles}</style>

      {/* HEADER */}
      <div className="header">
        <div className="header-logo">AP <span>Stats</span> Compass</div>
        {view !== "home" && (
          <button className="back-btn" onClick={() => { setView("home"); setConceptExpanded(null); }}>
            ← Home
          </button>
        )}
      </div>

      {/* HOME */}
      {view === "home" && (
        <div className="container">
          <div className="hero">
            <h1>Master AP<br /><em>Statistics</em></h1>
            <p>All 9 units covered — concepts, flashcards, and quizzes for the Olmsted Falls AP Stats course.</p>
          </div>
          <div className="home-actions">
            <div className="action-card" onClick={() => { resetQuiz(); setView("quiz"); }}>
              <div className="action-icon">🎯</div>
              <div className="action-label">Quick Quiz</div>
              <div className="action-sub">10 mixed questions</div>
            </div>
          </div>
          <div className="units-grid">
            {UNITS.map((u, i) => (
              <div
                key={u.id}
                className="unit-card"
                style={{ "--uc": u.color }}
                onClick={() => { setSelectedUnit(i); setView("unit"); setConceptExpanded(null); resetFlashcards(); }}
              >
                <div className="unit-emoji">{u.emoji}</div>
                <div className="unit-num">Unit {u.id}</div>
                <div className="unit-name">{u.title}</div>
                <div className="unit-weight">{u.weight} of exam</div>
                <div className="unit-desc">{u.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* UNIT PAGE */}
      {view === "unit" && unit && (
        <div style={{ "--unit-color": unit.color }}>
          <div className="unit-header">
            <div className="container" style={{ padding: "0 24px" }}>
              <div className="unit-header-top">
                <div className="unit-big-emoji">{unit.emoji}</div>
                <div className="unit-title-block">
                  <div style={{ fontSize: 12, color: "#555", marginBottom: 4 }}>UNIT {unit.id}</div>
                  <h2>{unit.title}</h2>
                  <span className="badge">{unit.weight} of exam</span>
                </div>
              </div>
            </div>
            <div className="nav-tabs">
              <button className={`nav-tab ${view === "unit" ? "active" : ""}`} onClick={() => setView("unit")}>📖 Concepts</button>
              <button className={`nav-tab ${view === "flashcards" ? "active" : ""}`} onClick={() => { setView("flashcards"); resetFlashcards(); }}>🃏 Flashcards</button>
            </div>
          </div>

          <div className="container">
            <div className="concept-list">
              {unit.concepts.map((c, i) => (
                <div key={i} className="concept-card" onClick={() => setConceptExpanded(conceptExpanded === i ? null : i)}>
                  <div className="concept-header">
                    <div className="concept-term">{c.term}</div>
                    <div className={`concept-chevron ${conceptExpanded === i ? "open" : ""}`}>▼</div>
                  </div>
                  {conceptExpanded === i && (
                    <div className="concept-body">
                      <div className="def">{c.definition}</div>
                      <div className="concept-formula">{c.formula}</div>
                      <div className="concept-example"><strong>Example: </strong>{c.example}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FLASHCARDS */}
      {view === "flashcards" && unit && (
        <div style={{ "--unit-color": unit.color }}>
          <div className="unit-header">
            <div className="container" style={{ padding: "0 24px" }}>
              <div className="unit-header-top">
                <div className="unit-big-emoji">{unit.emoji}</div>
                <div className="unit-title-block">
                  <div style={{ fontSize: 12, color: "#555", marginBottom: 4 }}>UNIT {unit.id}</div>
                  <h2>{unit.title}</h2>
                </div>
              </div>
            </div>
            <div className="nav-tabs">
              <button className="nav-tab" onClick={() => { setView("unit"); setConceptExpanded(null); }}>📖 Concepts</button>
              <button className="nav-tab active">🃏 Flashcards</button>
            </div>
          </div>

          <div className="flashcard-container" style={{ maxWidth: 600, margin: "0 auto" }}>
            <div className="fc-progress">
              {unit.flashcards.map((_, i) => (
                <div key={i} className={`fc-dot ${i <= cardIndex ? "done" : ""}`} />
              ))}
            </div>
            <div className="fc-count">{cardIndex + 1} / {unit.flashcards.length}</div>
            <div className={`flashcard ${cardFlipped ? "flipped" : ""}`} onClick={() => setCardFlipped(f => !f)}>
              <div className="fc-inner">
                <div className="fc-face front">
                  <div className="fc-label">Question</div>
                  <div className="fc-q">{unit.flashcards[cardIndex].q}</div>
                  <div className="fc-hint">Tap to reveal answer</div>
                </div>
                <div className="fc-face back">
                  <div className="fc-label">Answer</div>
                  <div className="fc-a">{unit.flashcards[cardIndex].a}</div>
                </div>
              </div>
            </div>
            <div className="fc-nav">
              <button className="fc-btn" disabled={cardIndex === 0} onClick={() => { setCardIndex(i => i - 1); setCardFlipped(false); }}>← Prev</button>
              <button className="fc-btn" onClick={() => setCardFlipped(f => !f)}>Flip</button>
              {cardIndex < unit.flashcards.length - 1 ? (
                <button className="fc-btn primary" onClick={() => { setCardIndex(i => i + 1); setCardFlipped(false); }}>Next →</button>
              ) : (
                <button className="fc-btn primary" onClick={resetFlashcards}>Restart 🔄</button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* QUIZ */}
      {view === "quiz" && (
        <div className="quiz-container" style={{ maxWidth: 640, margin: "0 auto" }}>
          {!quizDone ? (
            <>
              <div className="quiz-progress-bar">
                <div className="quiz-progress-fill" style={{ width: `${((quizIndex) / QUIZ_QUESTIONS.length) * 100}%` }} />
              </div>
              <div className="quiz-q-num">Question {quizIndex + 1} of {QUIZ_QUESTIONS.length}</div>
              <div className="quiz-question">{QUIZ_QUESTIONS[quizIndex].q}</div>
              <div className="quiz-options">
                {QUIZ_QUESTIONS[quizIndex].options.map((opt, i) => {
                  let cls = "quiz-option";
                  if (quizAnswered) cls += " answered";
                  if (quizAnswered && i === QUIZ_QUESTIONS[quizIndex].answer) cls += " correct";
                  if (quizAnswered && i === quizSelected && i !== QUIZ_QUESTIONS[quizIndex].answer) cls += " wrong";
                  return (
                    <div key={i} className={cls} onClick={() => handleQuizAnswer(i)}>
                      <div className="option-letter">{["A","B","C","D"][i]}</div>
                      <div>{opt}</div>
                    </div>
                  );
                })}
              </div>
              {quizAnswered && (
                <button className="quiz-next" onClick={nextQuizQuestion}>
                  {quizIndex + 1 < QUIZ_QUESTIONS.length ? "Next Question →" : "See Results"}
                </button>
              )}
            </>
          ) : (
            <div className="quiz-done">
              <div className="quiz-score">{quizScore}/{QUIZ_QUESTIONS.length}</div>
              <h3>{getScoreMsg(quizScore)}</h3>
              <p>Review the units where you struggled, then try again!</p>
              <button className="retry-btn" onClick={resetQuiz}>Try Again 🔄</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
