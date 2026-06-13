const UserDetail = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return (
    <div className="mx-auto mt-30">
      <h1 className="font-semibold text-2xl">Showing details for User {id}</h1>
    </div>
  );
};

export default UserDetail;
