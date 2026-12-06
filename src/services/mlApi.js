const DEFAULT_ML_PREDICT_URL = "http://127.0.0.1:8000/predict";
const DEFAULT_TIMEOUT_MS = 4000;

const DAYS_OF_WEEK = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function getTimeOfDayCategory(date = new Date()) {
  const hour = date.getHours();
  if (hour >= 7 && hour < 10) return "Morning_Peak";
  if (hour >= 10 && hour < 16) return "Midday";
  if (hour >= 16 && hour < 19) return "Evening_Peak";
  return "Off_Peak";
}

function deriveStatus(delayMinutes) {
  if (delayMinutes <= 3) return "On Time";
  if (delayMinutes <= 8) return "Slightly Delayed";
  return "Delayed";
}

/**
 * Build a complete payload matching the FastAPI /predict schema.
 * @param {Partial<Record<string, any>>} overrides
 */
export function buildPredictionPayload(overrides = {}) {
  const now = new Date();
  const hour = now.getHours();
  const currentStop = Number(overrides.current_stop_sequence ?? 4);
  const targetStop = Number(overrides.target_stop_sequence ?? 10);
  const stopsRemaining =
    overrides.stops_remaining_count ?? Math.max(1, targetStop - currentStop);

  return {
    route_id: overrides.route_id ?? 1,
    shift: overrides.shift ?? (hour < 12 ? "Morning" : "Evening"),
    current_stop_sequence: currentStop,
    target_stop_sequence: targetStop,
    time_of_day_category:
      overrides.time_of_day_category ?? getTimeOfDayCategory(now),
    day_of_week: overrides.day_of_week ?? DAYS_OF_WEEK[now.getDay()],
    distance_to_target_km: Number(overrides.distance_to_target_km ?? 12.4),
    current_speed_kmph: Number(overrides.current_speed_kmph ?? 36.5),
    historical_avg_time_mins: Number(overrides.historical_avg_time_mins ?? 18.0),
    traffic_level: overrides.traffic_level ?? 2,
    stops_remaining_count: Number(stopsRemaining),
    weather_condition: overrides.weather_condition ?? "Clear",
    dwell_time_at_last_stop_mins: Number(
      overrides.dwell_time_at_last_stop_mins ?? 0.8
    ),
    previous_stop_delay_mins: Number(overrides.previous_stop_delay_mins ?? 1.2),
    special_event_flag: Number(overrides.special_event_flag ?? 0),
  };
}

/**
 * Compute a deterministic offline fallback prediction when the ML service is unreachable.
 * @param {Record<string, any>} payload
 */
export function computeOfflineFallback(payload) {
  const speed = Math.max(10, Number(payload.current_speed_kmph) || 32);
  const distance = Math.max(0.5, Number(payload.distance_to_target_km) || 8);
  const historical = Math.max(
    1,
    Number(payload.historical_avg_time_mins) || (distance / speed) * 60
  );
  const prevDelay = Number(payload.previous_stop_delay_mins) || 0;
  const traffic = Number(payload.traffic_level) || 1;
  const trafficPenalty = traffic >= 3 ? 3.5 : traffic === 2 ? 1.5 : 0;

  const travelEstimate = (distance / speed) * 60;
  const blendedEta = Math.max(
    1,
    Math.round((travelEstimate * 0.55 + historical * 0.45 + trafficPenalty) * 10) /
      10
  );
  const predictedDelay =
    Math.round(Math.max(0, blendedEta - historical + prevDelay * 0.5) * 10) / 10;

  return {
    predicted_eta_minutes: blendedEta,
    predicted_delay_minutes: predictedDelay,
    status: deriveStatus(predictedDelay),
    isFallback: true,
  };
}

/**
 * Call the local FastAPI ML service at http://127.0.0.1:8000/predict.
 * Falls back cleanly to an offline estimate if the service is unavailable.
 *
 * @param {Partial<Record<string, any>>} input
 * @param {{ url?: string, timeoutMs?: number, signal?: AbortSignal }} [options]
 * @returns {Promise<{
 *   predicted_eta_minutes: number,
 *   predicted_delay_minutes: number,
 *   status: "On Time" | "Slightly Delayed" | "Delayed",
 *   isFallback: boolean
 * }>}
 */
export async function predictBusEta(input = {}, options = {}) {
  const payload = buildPredictionPayload(input);
  const url =
    options.url ||
    import.meta?.env?.VITE_ML_PREDICT_URL ||
    DEFAULT_ML_PREDICT_URL;
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const onExternalAbort = () => controller.abort();
  if (options.signal) {
    if (options.signal.aborted) {
      clearTimeout(timeoutId);
      return computeOfflineFallback(payload);
    }
    options.signal.addEventListener("abort", onExternalAbort, { once: true });
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      return computeOfflineFallback(payload);
    }

    const data = await response.json();
    const eta = Number(data?.predicted_eta_minutes);
    const delay = Number(data?.predicted_delay_minutes);

    if (!Number.isFinite(eta) || !Number.isFinite(delay)) {
      return computeOfflineFallback(payload);
    }

    return {
      predicted_eta_minutes: Math.round(eta * 10) / 10,
      predicted_delay_minutes: Math.round(delay * 10) / 10,
      status: data?.status || deriveStatus(delay),
      isFallback: false,
    };
  } catch {
    return computeOfflineFallback(payload);
  } finally {
    clearTimeout(timeoutId);
    if (options.signal) {
      options.signal.removeEventListener("abort", onExternalAbort);
    }
  }
}

export default predictBusEta;
