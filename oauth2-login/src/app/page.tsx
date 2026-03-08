import LoginButton from "@/components/Msal/LoginButton";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="">
      <div className="flex flex-col items-center gap-3 w-8/12 m-auto">
        <h3 className="text-lg font-bold">
          Choose your preferred login method from the list bellow
        </h3>
        <LoginButton label="Microsoft" />
        <Button className="max-w-2/3">Google</Button>
      </div>
    </main>
  );
}
