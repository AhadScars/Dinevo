import { RegisterForm } from "@/components/register-form";
import { Card } from "@/components/ui";

export const metadata = { title: "Add restaurant" };

export default function NewRestaurantPage() {
  return (
    <div className="grid gap-4">
      <Card tone="menu">
        <h1 className="font-sans text-2xl font-semibold text-[#7a1530]">Add a restaurant</h1>
        <p className="mt-1 text-sm text-muted">
          Only you can open an account. It stays pending until you mark it active. The password is saved on the restaurant page.
        </p>
        <div className="mt-4">
          <RegisterForm />
        </div>
      </Card>
    </div>
  );
}
