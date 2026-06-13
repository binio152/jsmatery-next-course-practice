import z from "zod";

const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  username: z.string(),
  email: z.email(),
  address: z.object({
    street: z.string(),
    suite: z.string(),
    city: z.string(),
    zipcode: z.string(),
    geo: z.object({
      lat: z.string(),
      lng: z.string(),
    }),
  }),
  phone: z.string(),
  website: z.string(),
  company: z.object({
    name: z.string(),
    catchPhrase: z.string(),
    bs: z.string(),
  }),
});

type User = z.infer<typeof UserSchema>;

const getUserById = async (id: number): Promise<User> => {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`,
    { method: "GET" },
  );

  const data = await response.json();

  const result = UserSchema.parse(data);
  return result;
};

const UserDetail = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  
  const {
    name,
    username,
    email,
    company: { name: companyName },
  } = await getUserById(parseInt(id));
  return (
    <div className="flex flex-col gap-3 items-center">
      <h1 className="font-semibold text-2xl">Showing details for {username}</h1>

      <p>ID: {id}</p>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Work at: {companyName}</p>
    </div>
  );
};

export default UserDetail;
