interface OpenMeteoForecast {
  current: {
    apparent_temperature: number;
    relative_humidity_2m: number;
    temperature_2m: number;
    weather_code: number;
    wind_speed_10m: number;
  };
  daily: {
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    time: string[];
    weather_code: number[];
  };
}

interface OpenMeteoGeoResult {
  results?: Array<{
    country: string;
    country_code: string;
    latitude: number;
    longitude: number;
    name: string;
  }>;
}

export { type OpenMeteoForecast, type OpenMeteoGeoResult };
