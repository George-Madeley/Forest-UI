import { getAuthReturnPath } from "@forest/ui/components/AuthGuard";
import useRouter from "@forest/ui/hooks/useRouter";
import Button from "@mui/material/Button";

export default function LoginPage() {
  const { searchParams, navigate } = useRouter();

  const handleSignIn = async () => {
    localStorage.setItem("token", "…"); // Your app's sign-in.
    // Back to the page AuthGuard sent the user from, or "/".
    navigate(getAuthReturnPath(searchParams), { history: "replace" });
  };

  return (
    <Button onClick={handleSignIn} variant="contained">
      Sign in
    </Button>
  );
}
