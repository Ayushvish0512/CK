import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, type Variants } from 'framer-motion';

const ink = '#1A1A1A';
const yellow = '#F5C400';
const blue = '#0047FF';
const red = '#E52421';
const canvas = '#F4F3EF';
const muted = '#E8E6DF';
const secondary = '#4A4A4A';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const repoUrl = 'https://github.com/Ayushvish0512/weather-project';
const prdUrl = 'https://github.com/Ayushvish0512/weather-project/blob/main/prd.md';

const pipeline = [
  { step: '01', title: 'Open-Meteo Archive', detail: 'Hourly Gurgaon observations, 2020 to present.' },
  { step: '02', title: 'data/bootstrap.py', detail: 'Yearly CSV chunks, skip existing, fill gaps.' },
  { step: '03', title: 'ml/preprocess.py', detail: '26 leakage-safe features and lag/rolling windows.' },
  { step: '04', title: 'ml/train_all.py', detail: '7 models compared, best MAE becomes model.pkl.' },
  { step: '05', title: 'ml/evaluate.py', detail: 'Predictions vs actuals, MAE/RMSE stored per version.' },
  { step: '06', title: 'FastAPI + webhook', detail: 'Next-hour, multi-hour, today; hourly push.' },
];

const capabilities = [
  {
    icon: 'cloud',
    title: 'Collect',
    body: 'Download historical hourly observations from the Open-Meteo archive in yearly chunks, retrying rate limits and skipping files that already exist.',
  },
  {
    icon: 'science',
    title: 'Engineer',
    body: 'Build cyclical time features, raw weather signals, a humidity/pressure ratio, lags from 1 to 24 hours, and 6-hour rolling statistics.',
  },
  {
    icon: 'model_training',
    title: 'Train & evaluate',
    body: 'Compare seven regressors on a chronological 80/20 split, auto-select the lowest MAE, and track MAE/RMSE per model version.',
  },
  {
    icon: 'api',
    title: 'Serve & notify',
    body: 'Expose next-hour, multi-hour, and today forecasts through FastAPI, with optional hourly webhook pushes and a Render-ready service.',
  },
];

const flow = [
  {
    step: '01',
    title: 'Bootstrap history',
    body: 'data/bootstrap.py pulls archive data year by year into CSV files, skipping existing chunks and handling 429 responses with backoff.',
  },
  {
    step: '02',
    title: 'Engineer features',
    body: 'ml/preprocess.py merges the CSVs, encodes cyclical time, derives weather ratios, and adds lagged/rolling temperature signals.',
  },
  {
    step: '03',
    title: 'Train models',
    body: 'ml/train_all.py trains seven regressors with 100 checkpoints and 500 trees, then writes each model and the best performer to ml/.',
  },
  {
    step: '04',
    title: 'Evaluate',
    body: 'ml/evaluate.py joins stored predictions with actual weather and writes MAE/RMSE and the sample count to model_metrics.',
  },
  {
    step: '05',
    title: 'Serve forecast',
    body: 'FastAPI loads model.pkl, engineers features from the latest 30 rows, and rolls features forward for multi-step forecasts.',
  },
  {
    step: '06',
    title: 'Notify & deploy',
    body: 'An hourly scheduler pushes next-hour predictions to registered webhooks; render.yaml packages the service for Render.',
  },
];

const models = [
  { name: 'gradient_boosting', type: 'Ensemble', mae: '0.2036', best: true },
  { name: 'random_forest', type: 'Ensemble', mae: '0.2938', best: false },
  { name: 'xgboost', type: 'Boosting', mae: '0.3097', best: false },
  { name: 'decision_tree', type: 'Single tree', mae: '0.3988', best: false },
  { name: 'linear_regression', type: 'Linear', mae: '1.3079', best: false },
  { name: 'ridge', type: 'Regularized linear', mae: '1.3080', best: false },
  { name: 'knn', type: 'Instance-based', mae: '1.5433', best: false },
];

const engineering = [
  {
    title: 'Leakage-safe design',
    body: 'feels_like, daily max/min, and day_of_week were removed. Lags shift by at least one hour, and rolling statistics are computed on shift(1) so the current temperature never appears in its own window.',
  },
  {
    title: 'Chronological split',
    body: 'The 80/20 split is time-ordered, never shuffled. Training uses 43,000 rows and testing 10,800 rows from the 54,000-row dataset.',
  },
  {
    title: 'RAM-safe training',
    body: 'float32 arrays, one model at a time, gc.collect() between epochs, max_samples/max_features of 0.8, XGBoost histogram binning, and n_jobs=-1 for CPU parallelism.',
  },
  {
    title: 'Versioning & retraining',
    body: 'Every run saves model_vN.pkl, and the lowest-MAE model becomes model.pkl. The planned weekly cycle refreshes data, retrains, predicts, and evaluates.',
  },
];

const repoGroups = [
  {
    title: 'API service',
    files: ['app/main.py — FastAPI app and hourly scheduler', 'app/predict.py — forecast endpoints and multi-step rollout', 'app/webhook.py — registration, dispatch, manual send'],
  },
  {
    title: 'ML pipeline',
    files: ['ml/preprocess.py — 26 features and leakage-safe windows', 'ml/train.py — quick RandomForest baseline', 'ml/train_all.py — 7-model comparison and best selection', 'ml/evaluate.py — MAE/RMSE against actuals'],
  },
  {
    title: 'Data & database',
    files: ['data/bootstrap.py — yearly Open-Meteo downloads', 'db/postgres.py — schema, pool, inserts, queries', 'data/weather_*.csv — hourly training rows'],
  },
  {
    title: 'Configuration',
    files: ['requirements.txt — full ML/API dependencies', 'render_requirements.txt — inference-only runtime', 'render.yaml — Render web service definition', '.env.example — local environment template'],
  },
];

const apiRoutes = [
  { method: 'GET', path: '/', note: 'Health check' },
  { method: 'GET', path: '/predict/next-hour', note: 'Next-hour temperature plus a weather summary' },
  { method: 'GET', path: '/predict/hours?hours=6', note: 'Next 1–24 hours with rolled-forward features' },
  { method: 'GET', path: '/predict/today', note: 'Remaining hours of the current UTC day' },
  { method: 'POST', path: '/webhook/register', note: 'Register a URL for hourly predictions' },
  { method: 'DELETE', path: '/webhook/unregister', note: 'Remove a registered URL' },
  { method: 'GET', path: '/webhook/list', note: 'List registered URLs' },
  { method: 'POST', path: '/webhook/send?hours_ahead=1', note: 'Manually push a prediction' },
];

const runCode = `py -m venv venv
.venv\\Scripts\\pip install -r requirements.txt

# .env: DATABASE_URL, WEATHER_CITY, MODEL_VERSION, WEBHOOK_URL

.venv\\Scripts\\python.exe db/postgres.py
.venv\\Scripts\\python.exe data/bootstrap.py
.venv\\Scripts\\python.exe ml/train_all.py
.venv\\Scripts\\python.exe ml/evaluate.py
.venv\\Scripts\\uvicorn.exe app.main:app --reload`;

const scopeItems = [
  'Gurgaon coordinates (28.4595, 77.0266) are fixed; this is a single-city model.',
  'Training uses historical archive data through yesterday; forecasts use the latest 30 rows or a live archive fetch.',
  'The model predicts temperature from observed history; it is not a general numerical weather prediction service.',
  'Webhook URLs are held in memory, so they reset when the API restarts.',
  'Postgres stores predictions and metrics; training data stays in CSV files.',
  'The hourly webhook scheduler is built in; data refresh and weekly retraining are run via scripts or an external scheduler.',
];

const links = [
  {
    label: 'Repository',
    title: 'weather-project',
    note: 'FastAPI service, ML pipeline, PostgreSQL helpers, and Render configuration.',
    url: repoUrl,
    meta: 'Public · Python',
  },
  {
    label: 'Project brief',
    title: 'prd.md',
    note: 'Quick start, architecture, API reference, training results, and deployment notes.',
    url: prdUrl,
    meta: 'Public · Markdown',
  },
];

const WeatherProject = () => {
  const reduce = useReducedMotion();

  useEffect(() => {
    document.title = 'Weather Prediction ML | Ayush Vishwakarma';
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        'content',
        'Weather Prediction ML: an end-to-end Gurgaon hourly temperature forecasting system using Open-Meteo history, 26 leakage-safe features, seven ML models, FastAPI endpoints, and webhook notifications. Architecture, results, and repository links.',
      );
    }
  }, []);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.06, delayChildren: reduce ? 0 : 0.04 } },
  };

  const fadeUp: Variants = {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.5, ease: EASE },
    },
  };

  return (
    <main className="overflow-x-hidden">
      <section className="relative overflow-hidden border-b-2 border-[#1A1A1A]">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(26,26,26,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(26,26,26,0.06) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -top-40 right-[-12%] h-[32rem] w-[32rem] rounded-full bg-[#F5C400]/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <motion.div variants={container} initial="hidden" animate="show" className="lg:col-span-7">
              <motion.div
                variants={fadeUp}
                className="mb-6 inline-flex flex-wrap items-center gap-2 border-2 border-[#1A1A1A] bg-[#F5C400] px-3 py-1.5 font-headline text-xs font-bold uppercase tracking-widest brutal-shadow-sm"
              >
                <span>Case Study</span>
                <span className="h-2 w-2 border-2 border-[#1A1A1A] bg-white" />
                <span>Machine Learning</span>
                <span className="h-2 w-2 border-2 border-[#1A1A1A] bg-white" />
                <span>Gurgaon</span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="font-headline text-4xl font-black uppercase leading-[0.95] tracking-tighter [text-wrap:balance] sm:text-5xl md:text-6xl lg:text-7xl"
              >
                Weather Prediction <span className="inline-block bg-[#F5C400] px-2 md:px-3">ML</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-2xl text-base leading-relaxed text-[#4A4A4A] md:text-lg"
              >
                An end-to-end hourly temperature forecasting system for Gurgaon: Open-Meteo archive history,
                leakage-safe feature engineering, a seven-model comparison, FastAPI predictions, and hourly webhook
                pushes. 54,000 rows, 26 features, 0.20°C best MAE.
              </motion.p>

              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-[#1A1A1A] bg-[#1A1A1A] px-5 py-3.5 font-headline text-xs font-bold uppercase text-white transition-all brutal-shadow brutal-shadow-hover hover:bg-[#0047FF] md:text-sm"
                >
                  View repository
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
                <a
                  href={prdUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-[#1A1A1A] bg-white px-5 py-3.5 font-headline text-xs font-bold uppercase transition-all brutal-shadow brutal-shadow-hover hover:bg-[#F5C400] md:text-sm"
                >
                  Read the PRD
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    description
                  </span>
                </a>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 border-2 border-[#1A1A1A] bg-[#F4F3EF] px-5 py-3.5 font-headline text-xs font-bold uppercase transition-all brutal-shadow brutal-shadow-hover hover:bg-white md:text-sm"
                >
                  Back to systems
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    arrow_back
                  </span>
                </Link>
              </motion.div>

              <motion.p
                variants={fadeUp}
                className="mt-4 font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]"
              >
                Public repository · Archive data needs no API key · Model trained locally
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t-2 border-[#1A1A1A] pt-5 md:grid-cols-4"
              >
                {[
                  { value: '54k', label: 'training rows' },
                  { value: '26', label: 'engineered features' },
                  { value: '7', label: 'models compared' },
                  { value: '0.20°C', label: 'best MAE' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="font-headline text-lg font-black md:text-xl">{item.value}</div>
                    <div className="mt-0.5 font-headline text-[10px] font-bold uppercase leading-snug tracking-wider text-[#4A4A4A]">
                      {item.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div variants={fadeUp} className="relative lg:col-span-5">
              <div className="relative bg-white border-[3px] border-[#1A1A1A] brutal-shadow-lg">
                <div className="flex items-center justify-between gap-3 border-b-2 border-[#1A1A1A] px-4 py-3">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">
                    <span className="inline-block h-2.5 w-2.5 border-2 border-[#1A1A1A] bg-[#0047FF]" />
                    weather_pipeline.txt
                  </div>
                  <span className="inline-flex items-center gap-1.5 border-2 border-[#1A1A1A] bg-[#F5C400] px-2 py-1 font-headline text-[10px] font-bold uppercase">
                    <span className="h-1.5 w-1.5 animate-pulse bg-[#1A1A1A]" />
                    local-first
                  </span>
                </div>

                <div className="space-y-2 p-4 md:p-5">
                  {pipeline.map((row, index) => (
                    <motion.div
                      key={row.step}
                      initial={reduce ? false : { opacity: 0, x: 12 }}
                      animate={reduce ? undefined : { opacity: 1, x: 0 }}
                      transition={{ delay: 0.25 + index * 0.07, duration: reduce ? 0 : 0.4, ease: EASE }}
                      className="flex items-start gap-3 border-2 border-[#1A1A1A] bg-[#F4F3EF] px-3 py-2.5"
                    >
                      <span className="flex-none font-mono text-[10px] font-bold text-[#4A4A4A]">{row.step}</span>
                      <div className="min-w-0">
                        <div className="font-headline text-xs font-bold uppercase">{row.title}</div>
                        <div className="mt-0.5 text-xs leading-snug text-[#4A4A4A]">{row.detail}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="border-t-2 border-[#1A1A1A] bg-[#1A1A1A] px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-white">
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-[#F5C400]" aria-hidden="true">
                      lock
                    </span>
                    public weather data · no campaign data
                  </span>
                </div>
              </div>

              <motion.div
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-5 -left-3 rotate-2 border-2 border-[#1A1A1A] bg-[#0047FF] px-3 py-2 font-headline text-[10px] font-bold uppercase text-white brutal-shadow-sm md:-left-6"
              >
                0.20°C best MAE
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section aria-labelledby="capabilities-heading" className="border-b-2 border-[#1A1A1A] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#E52421]">
                01 / What it does
              </p>
              <h2
                id="capabilities-heading"
                className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl"
              >
                From observations to forecasts.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
              The system is split into data collection, feature engineering, training/evaluation, and serving so
              every forecast can be traced back to the observations and model version that produced it.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 md:gap-8">
            {capabilities.map((item, index) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={reduce ? undefined : { y: -6 }}
                className="flex flex-col border-2 border-[#1A1A1A] bg-[#F4F3EF] p-6 brutal-shadow transition-[box-shadow,border-color] duration-300 hover:border-[#F5C400] hover:shadow-[8px_8px_0_#1A1A1A]"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center border-2 border-[#1A1A1A] bg-[#F5C400] text-[#1A1A1A]">
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="font-headline text-lg font-black uppercase">{item.title}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">
                    0{index + 1}
                  </span>
                </div>
                <p className="flex-1 text-sm leading-relaxed text-[#4A4A4A]">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="flow-heading" className="border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#0047FF]">
                02 / Data flow
              </p>
              <h2
                id="flow-heading"
                className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl"
              >
                History becomes a forecast.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
              A training run and a prediction run share the same feature pipeline. The model only sees values that
              would have been available at inference time.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="space-y-3 lg:col-span-7"
            >
              {flow.map((row) => (
                <motion.div
                  key={row.step}
                  variants={fadeUp}
                  className="flex gap-4 border-2 border-[#1A1A1A] bg-white p-4 brutal-shadow md:p-5"
                >
                  <span className="flex h-9 w-9 flex-none items-center justify-center border-2 border-[#1A1A1A] bg-[#F5C400] font-mono text-xs font-black">
                    {row.step}
                  </span>
                  <div>
                    <h3 className="font-headline text-base font-black uppercase md:text-lg">{row.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#4A4A4A]">{row.body}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="space-y-6 lg:col-span-5">
              <div className="border-2 border-[#1A1A1A] bg-white p-6 brutal-shadow">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="font-headline text-lg font-black uppercase">Feature groups</h3>
                  <span className="border-2 border-[#1A1A1A] bg-[#F5C400] px-2 py-1 font-headline text-[10px] font-bold uppercase">
                    26 total
                  </span>
                </div>
                <div className="space-y-3 text-sm leading-relaxed text-[#4A4A4A]">
                  <p>
                    <span className="font-headline text-xs font-black uppercase">Time (8):</span> cyclical hour and
                    month, season, daytime flag.
                  </p>
                  <p>
                    <span className="font-headline text-xs font-black uppercase">Raw weather (10):</span> humidity,
                    dew point, pressure, cloud cover, wind speed/direction/gusts, precipitation, rain, weather code.
                  </p>
                  <p>
                    <span className="font-headline text-xs font-black uppercase">Derived (1):</span> humidity/pressure
                    ratio.
                  </p>
                  <p>
                    <span className="font-headline text-xs font-black uppercase">Lags (5):</span> 1, 2, 3, 6, and 24
                    hours.
                  </p>
                  <p>
                    <span className="font-headline text-xs font-black uppercase">Rolling (2):</span> 6-hour mean and
                    standard deviation on a shifted series.
                  </p>
                </div>
              </div>

              <div className="border-2 border-[#1A1A1A] bg-white p-6 brutal-shadow">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="font-headline text-lg font-black uppercase">Leakage guards</h3>
                  <span className="border-2 border-[#1A1A1A] bg-[#0047FF] px-2 py-1 font-headline text-[10px] font-bold uppercase text-white">
                    Important
                  </span>
                </div>
                <ul className="space-y-2 text-sm leading-relaxed text-[#4A4A4A]">
                  <li>No current-hour temperature in lag or rolling windows.</li>
                  <li>Daily max/min and feels_like were removed as leakage/deriver risks.</li>
                  <li>day_of_week was removed for zero correlation and importance.</li>
                  <li>Rolling windows use shift(1) before the window.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="models-heading" className="border-b-2 border-[#1A1A1A] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#E52421]">
                03 / Model results
              </p>
              <h2
                id="models-heading"
                className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl"
              >
                Seven models, one winner.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
              Trained on 54,000 rows (2020–2026) with a chronological 80/20 split. MAE is in degrees Celsius;
              lower is better. Gradient boosting won at 0.2036°C.
            </p>
          </div>

          <div className="overflow-x-auto border-2 border-[#1A1A1A] bg-white brutal-shadow">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b-2 border-[#1A1A1A] bg-[#F5C400] font-mono text-[10px] uppercase tracking-widest">
                  <th className="px-4 py-3">Rank</th>
                  <th className="px-4 py-3">Model</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3 text-right">MAE (°C)</th>
                  <th className="px-4 py-3">Note</th>
                </tr>
              </thead>
              <tbody>
                {models.map((model, index) => (
                  <tr
                    key={model.name}
                    className={`border-b border-[#1A1A1A] last:border-b-0 ${
                      model.best ? 'bg-[#F5C400]' : 'bg-white'
                    }`}
                  >
                    <td className="px-4 py-3 font-mono text-xs">{index + 1}</td>
                    <td className="px-4 py-3 font-mono text-xs font-bold">{model.name}</td>
                    <td className="px-4 py-3 text-sm text-[#4A4A4A]">{model.type}</td>
                    <td className="px-4 py-3 text-right font-mono text-sm font-black">{model.mae}</td>
                    <td className="px-4 py-3 text-xs text-[#4A4A4A]">
                      {model.best ? 'Best → model.pkl' : 'Baseline / comparison'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="border-2 border-[#1A1A1A] bg-[#F4F3EF] p-4">
              <p className="font-headline text-xs font-bold uppercase">Dataset</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A4A4A]">
                54,000 hourly rows from 2020–2026; 43,000 train / 10,800 test.
              </p>
            </div>
            <div className="border-2 border-[#1A1A1A] bg-[#F4F3EF] p-4">
              <p className="font-headline text-xs font-bold uppercase">Training budget</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A4A4A]">
                100 checkpoints and 500 trees for ensemble models; single-pass baselines for linear/tree/KNN.
              </p>
            </div>
            <div className="border-2 border-[#1A1A1A] bg-[#F4F3EF] p-4">
              <p className="font-headline text-xs font-bold uppercase">Optional GPU</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A4A4A]">
                XGBoost and a PyTorch MLP trainer can use CUDA when available; the benchmarked table is CPU.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="engineering-heading" className="border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#0047FF]">
                04 / Engineering
              </p>
              <h2
                id="engineering-heading"
                className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl"
              >
                Details that keep it honest.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
              The interesting part is not just the model card; it is the guards around features, splits, memory, and
              model selection.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 md:gap-8">
            {engineering.map((item, index) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
                initial="hidden"
                whileHover={reduce ? undefined : { y: -6 }}
                className="border-2 border-[#1A1A1A] bg-white p-6 brutal-shadow md:p-8"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center border-2 border-[#1A1A1A] bg-[#F5C400] font-mono text-xs font-black">
                  0{index + 1}
                </div>
                <h3 className="mb-3 font-headline text-lg font-black uppercase leading-tight">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#4A4A4A]">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="repos-heading" className="border-b-2 border-[#1A1A1A] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#E52421]">
                05 / Repository
              </p>
              <h2
                id="repos-heading"
                className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl"
              >
                One repo, full stack.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
              The project is a single Python repository: API, ML training, data bootstrap, PostgreSQL helpers, and
              Render configuration.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            <div className="border-2 border-[#1A1A1A] bg-[#F4F3EF] p-6 brutal-shadow md:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">Repository</p>
                  <h3 className="mt-1 font-headline text-2xl font-black uppercase">weather-project</h3>
                </div>
                <span className="border-2 border-[#1A1A1A] bg-white px-2 py-1 font-headline text-[10px] font-bold uppercase">
                  Public
                </span>
              </div>

              <div className="space-y-5">
                {repoGroups.map((group) => (
                  <div key={group.title}>
                    <h4 className="mb-2 font-headline text-xs font-black uppercase tracking-widest text-[#0047FF]">
                      {group.title}
                    </h4>
                    <ul className="space-y-2">
                      {group.files.map((file) => (
                        <li
                          key={file}
                          className="border-2 border-[#1A1A1A] bg-white px-3 py-2 font-mono text-[11px] leading-relaxed text-[#1A1A1A]"
                        >
                          {file}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-between gap-3 border-2 border-[#1A1A1A] bg-[#1A1A1A] px-4 py-3 font-headline text-xs font-bold uppercase text-white transition-colors hover:bg-[#0047FF]"
              >
                Open repository
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            </div>

            <div className="flex flex-col gap-6">
              <div className="border-2 border-[#1A1A1A] bg-white p-6 brutal-shadow">
                <h3 className="mb-3 font-headline text-lg font-black uppercase">API surface</h3>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] text-left">
                    <thead>
                      <tr className="border-b-2 border-[#1A1A1A] font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">
                        <th className="py-2 pr-3">Method</th>
                        <th className="py-2 pr-3">Path</th>
                        <th className="py-2">Note</th>
                      </tr>
                    </thead>
                    <tbody>
                      {apiRoutes.map((route) => (
                        <tr key={route.path} className="border-b border-[#1A1A1A] last:border-b-0">
                          <td className="py-2 pr-3 font-mono text-[10px] font-bold">{route.method}</td>
                          <td className="py-2 pr-3 font-mono text-[11px]">{route.path}</td>
                          <td className="py-2 text-xs text-[#4A4A4A]">{route.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#4A4A4A]">
                  Training and evaluation run as CLI scripts (<span className="font-mono">ml/train_all.py</span> and{' '}
                  <span className="font-mono">ml/evaluate.py</span>); the current app exposes prediction and webhook
                  routes.
                </p>
              </div>

              <div className="border-2 border-[#1A1A1A] bg-white p-6 brutal-shadow">
                <h3 className="mb-3 font-headline text-lg font-black uppercase">Data & secrets</h3>
                <ul className="space-y-2 text-sm leading-relaxed text-[#4A4A4A]">
                  <li>Open-Meteo archive data is public weather observation data.</li>
                  <li>Database, webhook, and optional API credentials stay in a local .env file.</li>
                  <li>CSVs and model artifacts stay local; this page publishes no rows or weights.</li>
                  <li>No personal data is used in the training set.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="run-heading" className="border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#E52421]">
                06 / Run locally
              </p>
              <h2
                id="run-heading"
                className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl"
              >
                Bootstrap, train, serve.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
              The quick path is a virtual environment, a local Postgres instance, historical CSVs, a full training
              run, and the FastAPI server.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="border-2 border-[#1A1A1A] bg-white p-5 brutal-shadow lg:col-span-7 md:p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-8 w-8 flex-none items-center justify-center border-2 border-[#1A1A1A] bg-[#1A1A1A] font-mono text-xs font-black text-white">
                  01
                </span>
                <h3 className="font-headline text-base font-black uppercase md:text-lg">Pipeline commands</h3>
              </div>
              <pre className="overflow-x-auto border-2 border-[#1A1A1A] bg-[#1A1A1A] p-4 font-mono text-[11px] leading-relaxed text-[#E8E6DF]">
                <code>{runCode}</code>
              </pre>
              <p className="mt-3 text-xs leading-relaxed text-[#4A4A4A]">
                Use the venv Python explicitly after setup. Initialize the database before bootstrap/evaluation;{' '}
                <span className="font-mono">ml/train_all.py</span> writes the model artifacts, and{' '}
                <span className="font-mono">ml/evaluate.py</span> needs stored predictions plus actuals.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="border-2 border-[#1A1A1A] bg-white p-5 brutal-shadow">
                <h3 className="mb-2 font-headline text-sm font-black uppercase">Render deployment</h3>
                <p className="text-xs leading-relaxed text-[#4A4A4A]">
                  <span className="font-mono">render.yaml</span> defines a Python web service in Singapore with an
                  inference-only install. Train locally and ship <span className="font-mono">model.pkl</span>; free
                  tier cold starts and RAM limits are the main constraints.
                </p>
              </div>
              <div className="border-2 border-[#1A1A1A] bg-white p-5 brutal-shadow">
                <h3 className="mb-2 font-headline text-sm font-black uppercase">Scheduling</h3>
                <p className="text-xs leading-relaxed text-[#4A4A4A]">
                  The API includes an hourly webhook scheduler. Data refresh and weekly retraining are script-based;
                  add cron/Task Scheduler for unattended runs.
                </p>
              </div>
              <div className="border-2 border-[#1A1A1A] bg-white p-5 brutal-shadow">
                <h3 className="mb-2 font-headline text-sm font-black uppercase">Swagger</h3>
                <p className="text-xs leading-relaxed text-[#4A4A4A]">
                  With the server running, open <span className="font-mono">/docs</span> for the interactive API
                  reference.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="scope-heading" className="border-b-2 border-[#1A1A1A] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#0047FF]">
                07 / Scope
              </p>
              <h2
                id="scope-heading"
                className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl"
              >
                What this system is.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4A4A4A]">
                A single-city, history-based forecasting system with an evaluation loop and a deployment path. It is
                deliberately compact: one target, one city, one model artifact at a time.
              </p>
            </div>

            <ul className="space-y-3 lg:col-span-7">
              {scopeItems.map((item) => (
                <li key={item} className="flex items-start gap-3 border-2 border-[#1A1A1A] bg-[#F4F3EF] p-4">
                  <span className="material-symbols-outlined flex-none text-[#0047FF]" aria-hidden="true">
                    info
                  </span>
                  <span className="text-sm leading-relaxed text-[#4A4A4A]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="links-heading" className="border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#E52421]">
                08 / Links
              </p>
              <h2
                id="links-heading"
                className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl"
              >
                Code & brief.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
              The repository is public. The PRD contains the full quick start, architecture, API reference, and
              training results.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {links.map((link, index) => (
              <a
                key={link.title}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-6 border-2 border-[#1A1A1A] bg-white p-6 brutal-shadow brutal-shadow-hover transition-all hover:bg-[#F5C400] md:p-8"
              >
                <span>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="border-2 border-[#1A1A1A] bg-[#F4F3EF] px-2 py-1 font-headline text-[10px] font-bold uppercase">
                      0{index + 1} / {link.label}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">{link.meta}</span>
                  </div>
                  <h3 className="font-headline text-xl font-black uppercase leading-tight md:text-2xl">{link.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">{link.note}</p>
                  <p className="mt-4 break-all font-mono text-[11px] text-[#4A4A4A]">{link.url}</p>
                </span>
                <span className="inline-flex items-center justify-between gap-3 border-t-2 border-[#1A1A1A] pt-4 font-headline text-xs font-bold uppercase">
                  Open link
                  <span className="material-symbols-outlined text-base transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                    open_in_new
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="cta-heading" className="bg-[#F5C400] border-t-2 border-[#1A1A1A]">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center md:px-12 md:py-24">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
            className="mb-6 inline-block border-2 border-[#1A1A1A] bg-[#1A1A1A] px-3 py-1 font-headline text-xs font-bold uppercase tracking-widest text-white"
          >
            Next step
          </motion.p>
          <motion.h2
            id="cta-heading"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.6, delay: 0.08, ease: EASE }}
            className="font-headline text-3xl font-black uppercase leading-none tracking-tight md:text-5xl"
          >
            Forecast your
            <br />
            <span className="text-[#0047FF]">own city</span>
          </motion.h2>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.6, delay: 0.16, ease: EASE }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#1A1A1A] md:text-lg"
          >
            Share a location and history window, and I will map the data collection, features, model comparison,
            and API you need.
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.6, delay: 0.24, ease: EASE }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 border-2 border-[#1A1A1A] bg-[#1A1A1A] px-6 py-4 font-headline text-sm font-bold uppercase text-white brutal-shadow brutal-shadow-hover transition-colors hover:bg-white hover:text-[#1A1A1A]"
            >
              Back to systems
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
            <a
              href="mailto:ayushvishwakarma0512@gmail.com?subject=Weather%20forecasting%20project"
              className="inline-flex items-center gap-2 border-2 border-[#1A1A1A] bg-white px-6 py-4 font-headline text-sm font-bold uppercase brutal-shadow brutal-shadow-hover transition-colors hover:bg-[#0047FF] hover:text-white"
            >
              Email me
              <span className="material-symbols-outlined" aria-hidden="true">
                mail_outline
              </span>
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default WeatherProject;