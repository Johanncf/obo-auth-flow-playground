"use client";

import { useMsal } from "@azure/msal-react";
import { loginRequest } from "@/msal/authConfig";
import { Button } from "../ui/button";

const LoginButton = ({ label }: { label: string }) => {
  const { instance } = useMsal();
  const handleMicrosoftLogin = () => {
    instance.loginRedirect(loginRequest).catch((e) => {
      console.error(`loginPopup failed: ${e}`);
    });
  };
  return (
    <Button className="max-w-2/3" onClick={handleMicrosoftLogin}>
      {label}
    </Button>
  );
};

export default LoginButton;
