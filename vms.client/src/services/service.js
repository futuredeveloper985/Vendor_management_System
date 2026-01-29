export const login = async (email, password) => {
    const response = await fetch("https://localhost:7062/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            Email: email,
            Password: password
        })
    });

    if (!response.ok) {
        const err = await response.text();
        throw new Error(err);
    }

    return response.json();
};
