export async function makeNWSRequest<T>(url: string): Promise<T | null> {
  const headers = {
    "User-Agent": 'MCP Demo Server',
    Accept: "application/json",
  };

  try {
    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return (await response.json()) as T;
  } catch (error) {
    console.error("Error making NWS request:", error);
    return null;
  }
}

export async function getCurrentWeatherReport(): Promise<CurrentWeatherReport | null> {
    const url = 'https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=rhrread&lang=tc';
    const data = await makeNWSRequest<CurrentWeatherReport>(url);
    return data;
}

export async function getPlaceTemperatureFromReport(place: string, report: CurrentWeatherReport | null): Promise<number | null> {
    if (!report || !report.temperature) {
        return null;
    }
    const temperatureData = report.temperature.data.find((t) => t.place === place);
    return temperatureData ? temperatureData.value : null;
}


interface CurrentWeatherReport {
  rainfall?: {
      data: {
          unit: string;
          place: string;
          max: number;
          main: boolean;
      }[];
      startTime: string;
      endTime: string;
  };
  warningMessage?: string;
  icon?: number[];
  iconUpdateTime?: string;
  uvindex?: {
      data: {
          place: string;
          value: number;
          desc: string;
      }[];
      recordDesc: string;
  };
  updateTime: string;
  temperature?: {
      data: {
          place: string;
          value: number;
          unit: string;
      }[];
      recordTime: string;
  };
  tcmessage?: string;
  mintempFrom00To09?: string;
  rainfallFrom00To12?: string;
  rainfallLastMonth?: string;
  rainfallJanuaryToLastMonth?: string;
  humidity?: {
      data: {
          place: string;
          value: number;
          unit: string;
      }[];
      recordTime: string;
  };
}
