// Pure FinOps Forecaster Data & Calculation Engine (tested via node --test)

export const SERVICES = [
  { id: 'ml-inference', name: 'ML Inference Cluster', owner: 'Search AI Eng', shared: false, sharePct: 38, resources: ['gpu-a100-prod-01', 'gpu-a100-prod-02', 'code-review-bot-pool'] },
  { id: 'data-pipelines', name: 'Batch Data Pipelines', owner: 'Data Platform', shared: false, sharePct: 27, resources: ['spark-etl-us-west', 'bq-daily-rollup'] },
  { id: 'shared-k8s', name: 'Shared Kubernetes & Egress', owner: 'Core Infra (Shared)', shared: true, sharePct: 23, resources: ['gke-shared-mesh', 'nat-egress-gateway'] },
  { id: 'storage-logs', name: 'Observability & Object Store', owner: 'SRE / Platform', shared: true, sharePct: 12, resources: ['gcs-raw-telemetry', 'trace-ingest-v2'] }
];

export function generateSeries({ rangeDays = 30, ciLevel = 95, budgetLimit = 115000 } = {}) {
  const actualDays = Math.round(rangeDays * 0.67);
  const ciMultiplier = ciLevel === 95 ? 1.0 : 0.62;
  const points = [];
  let cumulative = 0;

  for (let day = 1; day <= rangeDays; day++) {
    const isForecast = day > actualDays;
    const weekdayWave = (day % 7 === 0 || day % 7 === 6) ? 0.72 : 1.08;
    const baseDaily = 3450 * weekdayWave + day * 14;
    const isAnomaly = day === Math.min(18, actualDays - 2) || (rangeDays >= 60 && day === 34);
    const anomalyDelta = isAnomaly ? 1950 : 0;
    const dailySpend = Math.round(baseDaily + anomalyDelta);

    const horizon = Math.max(0, day - actualDays);
    const halfBand = isForecast ? Math.round((260 + horizon * 95) * ciMultiplier) : 0;
    const lowDaily = Math.max(0, dailySpend - halfBand);
    const highDaily = dailySpend + halfBand;

    cumulative += dailySpend;
    const cumulativeLow = isForecast ? Math.round(cumulative - horizon * halfBand * 0.55) : cumulative;
    const cumulativeHigh = isForecast ? Math.round(cumulative + horizon * halfBand * 0.55) : cumulative;

    const breakdown = SERVICES.map(s => ({
      ...s,
      dailyCost: Math.round(dailySpend * (s.sharePct / 100)) + (isAnomaly && s.id === 'ml-inference' ? 900 : 0)
    }));

    points.push({
      day,
      label: `Day ${day}`,
      type: isForecast ? 'forecast' : 'actual',
      dailySpend,
      lowDaily,
      highDaily,
      cumulative,
      cumulativeLow,
      cumulativeHigh,
      isAnomaly,
      anomalyReason: isAnomaly
        ? 'Unscheduled GPU autoscaling burst on code-review-bot-pool (+56% above 7-day baseline)'
        : null,
      ownerAction: isAnomaly ? 'Route to Search AI Eng + Finance Partner for cap review' : 'Within normal guardrails',
      breakdown
    });
  }

  const last = points[points.length - 1];
  const actualTotal = points.filter(p => p.type === 'actual').reduce((s, p) => s + p.dailySpend, 0);
  const projectedTotal = last.cumulative;
  const breachPoint = points.find(p => p.cumulative > budgetLimit) || null;
  const sharedPct = SERVICES.filter(s => s.shared).reduce((s, x) => s + x.sharePct, 0);

  return {
    rangeDays,
    actualDays,
    ciLevel,
    budgetLimit,
    actualTotal,
    projectedTotal,
    projectedLow: last.cumulativeLow,
    projectedHigh: last.cumulativeHigh,
    varianceVsBudget: projectedTotal - budgetLimit,
    breachDay: breachPoint ? breachPoint.day : null,
    anomalyCount: points.filter(p => p.isAnomaly).length,
    sharedInfraPct: sharedPct,
    points
  };
}

export function clampIndex(index, length) {
  if (length <= 0) return 0;
  return Math.max(0, Math.min(length - 1, index));
}
