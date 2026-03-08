"use client";

import { useAccount, useMsal } from "@azure/msal-react";
import { useEffect, useState } from "react";
import { loginRequest } from "@/msal/authConfig";

const Roles = () => {
  const { instance, accounts } = useMsal();
  // const account = useAccount();
  const account = accounts[0];
  const [data, setData] = useState<string[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const token = await instance.acquireTokenSilent({
        scopes: loginRequest.scopes,
        account: account ?? undefined,
      });
      console.log("access_token", token.accessToken);
      const response = await fetch("https://localhost:7079/api/User/list-approles-assignments", {
        headers: {
          Authorization: `Bearer ${token.accessToken}`,
        },
      });
      console.log(response);
      const data: string[] = await response.json();
      setData(data);
    };

    console.log(account);
    if (account) fetchData();
  }, [instance, account]);
  return (
    <div>
      {data?.map((x, index) => (
        <span key={index + x} style={{ display: "block" }}>
          {x}
        </span>
      ))}
    </div>
  );
};

export default Roles;
