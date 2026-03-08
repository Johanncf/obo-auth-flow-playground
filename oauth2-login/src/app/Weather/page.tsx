"use client";

import { useMsal } from "@azure/msal-react";
import { useEffect, useState } from "react";
import { loginRequest } from "@/msal/authConfig";

const Weather = () => {
  const { instance, accounts } = useMsal();
  const [data, setData] = useState();

  useEffect(() => {
    const fetchData = async () => {
      console.log(accounts);
      const token = await instance.acquireTokenSilent({ ...loginRequest, account: accounts[0] });
      console.log(token);
      const response = await fetch("https://localhost:7079/WeatherForecast", {
        headers: {
          Authorization: `Bearer ${token.accessToken}`,
        },
      });
      console.log(response);
      const data = await response.json();
      setData(data);
    };

    if (accounts.length > 0) fetchData();
  }, [instance, accounts]);
  return <div>{JSON.stringify(data)}</div>;
};

export default Weather;
