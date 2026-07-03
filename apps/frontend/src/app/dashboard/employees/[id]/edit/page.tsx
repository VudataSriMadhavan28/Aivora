type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditEmployeePage({ params }: Props) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-4xl font-bold">
        Edit Employee
      </h1>

      <p className="mt-4 text-gray-500">
        Editing employee: {id}
      </p>
    </div>
  );
}