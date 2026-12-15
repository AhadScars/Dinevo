import { RegisterForm } from "@/components/register-form";
import { Card, ConsoleHeader } from "@/components/ui";

export const metadata = { title: "Add restaurant" };

export default function NewRestaurantPage() {
  return (
    <div className="grid gap-6">
      <ConsoleHeader
        kicker="Restaurants"
        title="Add a restaurant"
        text="Only you can open an account. It stays pending until you mark it active. The password is saved on the restaurant page."
      />
      <Card>
        <RegisterForm />
      </Card>
    </div>
  );
}
