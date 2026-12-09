interface UserProps {
    id: number;
    name: string;
}

const users: UserProps[] = [
    {id: 1, name: "John"},
    {id: 2, name: "Doe"},
    {id: 3, name: "Jane"},
];

const UserList = () => {
    return (
        <>
            <div className="text-center">
                <p className="font-bold underline-offset-4">User List</p>
                <ul className="text-center">
                    {users.map((user) => (
                        <li key={user.id}>{user.name}</li>
                    ))}
                </ul>
            </div>
        </>
    )
}
export default UserList;