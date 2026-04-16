import { CreateUserForm } from "@/components/features/Users";

export default function CreateUserPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold text-gray-900">Create User</h1>
        <p className="text-gray-600">
          Add a new user to the system. Fill in all required fields to create a user account.
        </p>
      </div>

      <div className="rounded-lg bg-white p-8 shadow-lg">
        <CreateUserForm />
      </div>
    </div>
  );
}
