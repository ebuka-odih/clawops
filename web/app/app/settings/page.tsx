import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <section className="section-shell py-4 sm:py-6">
      <Card className="rounded-3xl">
        <CardHeader>
          <CardTitle className="font-heading text-2xl">Settings</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted">
          Settings are optional in MVP. Add profile, notifications, and API keys here later.
        </CardContent>
      </Card>
    </section>
  );
}
