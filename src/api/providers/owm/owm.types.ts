interface OWMCurrentWeather {
  cod: number | string;
  dt: number;
  main: {
    feels_like: number;
    humidity: number;
    temp: number;
    temp_max: number;
    temp_min: number;
  };
  message?: string;
  name: string;
  sys: { country: string };
  weather: Array<{
    description: string;
    icon: string;
    id: number;
    main: string;
  }>;
  wind: { speed: number };
}

interface OWMForecastItem {
  dt: number;
  dt_txt: string;
  main: {
    humidity: number;
    temp: number;
    temp_max: number;
    temp_min: number;
  };
  weather: Array<{
    description: string;
    icon: string;
    id: number;
    main: string;
  }>;
  wind: { speed: number };
}

interface OWMForecastResponse {
  city: { country: string; name: string };
  cod: string;
  list: OWMForecastItem[];
  message?: number | string;
}

export {
  type OWMCurrentWeather,
  type OWMForecastItem,
  type OWMForecastResponse
};
