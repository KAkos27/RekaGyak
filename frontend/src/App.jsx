import { useEffect, useState } from "react";
import { deleteData, fetchData, postData } from "./api/http";

const App = () => {
    const [users, setUsers] = useState();
    const [loading, setLoading] = useState(false);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true);

            try {
                const userData = await fetchData();
                setUsers(userData);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    const handleSubmitForm = async (e) => {
        e.preventDefault();

        try {
            await postData({ name, email, password });
            setUsers((prevUsers) => [...prevUsers, { name, email }]);
        } catch (error) {
            console.error(error);
            setUsers(users);
        } finally {
            setName("");
            setEmail("");
            setPassword("");
        }
    };

    const handleDeleteUser = async (id) => {
        try {
            await deleteData(id);
            setUsers((prevUsers) => {
                const newUsers = prevUsers.filter((user) => user.id != id);
                return newUsers;
            });
        } catch (error) {
            console.error(error);
            setUsers(users);
        }
    };

    return (
        <>
            {loading ? (
                <div>Loading...</div>
            ) : (
                users && (
                    <table>
                        <thead>
                            <tr>
                                <th>name</th>
                                <th>email</th>
                                <th>delete</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>
                                        <button
                                            onClick={() =>
                                                handleDeleteUser(user.id)
                                            }
                                        >
                                            x
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )
            )}

            <form onSubmit={handleSubmitForm}>
                <label htmlFor="name">Name:</label>
                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <label htmlFor="password">password:</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <input type="submit" value={"sumbit"} />
            </form>
        </>
    );
};

export default App;
