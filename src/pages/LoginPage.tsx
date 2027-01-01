import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowLeft, Loader2, ShieldCheck, Wrench } from "lucide-react";
import { NeetflareLogo } from "@/components/brand/NeetflareLogo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { missingFirebaseVars } from "@/lib/firebase";

export function LoginPage() {
  const {
    firebaseUser,
    loading,
    signingIn,
    authError,
    isFirebaseConfigured,
    signInWithGoogle,
    clearAuthError,
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget =
    (location.state as { from?: string } | null)?.from || "/app";

  useEffect(() => {
    if (!loading && firebaseUser) {
      navigate(redirectTarget, { replace: true });
    }
  }, [firebaseUser, loading, navigate, redirectTarget]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-[#171717]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>
          <NeetflareLogo compact />
        </div>

        <Card className="shadow-card">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto mb-3">
              <NeetflareLogo />
            </div>
            <CardTitle className="text-xl">Sign in to NEETFLARE 2027</CardTitle>
            <CardDescription>
              Use your Google account. Each student&apos;s data is isolated under their own
              Firebase UID.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {!isFirebaseConfigured ? (
              <div className="rounded-xl border border-amber-300 bg-[#FFF7ED] p-4 text-xs text-neutral-700 space-y-2">
                <p className="font-semibold text-[#171717] flex items-center gap-1.5">
                  <Wrench className="h-4 w-4 text-[#F97316]" />
                  Firebase Configuration Required
                </p>
                <p className="leading-relaxed">
                  Google Sign-In activates automatically once you add your public Firebase Web App
                  variables in Cloudflare Pages (Settings → Environment variables):
                </p>
                <ul className="list-disc pl-4 space-y-0.5 font-mono text-[11px] text-neutral-600">
                  {missingFirebaseVars.map((key) => (
                    <li key={key}>{key}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <>
                {authError && (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-700 flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p>{authError}</p>
                      <button
                        type="button"
                        onClick={clearAuthError}
                        className="mt-1 font-semibold underline"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                )}

                <Button
                  type="button"
                  variant="flame"
                  size="lg"
                  className="w-full"
                  disabled={loading || signingIn}
                  onClick={() => void signInWithGoogle()}
                >
                  {signingIn || loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Connecting with Google...
                    </>
                  ) : (
                    <>
                      <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="currentColor"
                          d="M21.35 11.1h-9.18v2.92h5.27c-.23 1.48-1.71 4.35-5.27 4.35-3.17 0-5.76-2.62-5.76-5.87s2.59-5.87 5.76-5.87c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.79 4.1 14.69 3.2 12.17 3.2 7.21 3.2 3.2 7.22 3.2 12.2s4.01 9 8.97 9c5.18 0 8.61-3.64 8.61-8.77 0-.59-.06-1.03-.13-1.33z"
                        />
                      </svg>
                      Continue with Google
                    </>
                  )}
                </Button>
              </>
            )}

            <div className="rounded-xl border border-neutral-200/80 bg-[#FAFAFA] p-3.5 text-xs text-neutral-600 flex items-start gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#F97316] mt-0.5" />
              <p className="leading-relaxed">
                Your tasks, revisions, and test attempts are protected by strict Firestore Security
                Rules. No other student can view or edit your account.
              </p>
            </div>

            <p className="text-center text-[11px] text-neutral-500 pt-1">
              By signing in, you agree to our{" "}
              <Link to="/terms" className="underline hover:text-[#171717]">
                Terms of Use
              </Link>{" "}
              and{" "}
              <Link to="/privacy" className="underline hover:text-[#171717]">
                Privacy Policy
              </Link>
              .
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
