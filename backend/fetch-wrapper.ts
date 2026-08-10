function getApiKey(): string {
  const API_KEY = process.env['API_KEY'];

  if (!API_KEY) {
    throw new Error(
      'API_KEY is not defined in the environment variables.'
    );
  }

  return API_KEY;
}

export async function create(
    url: string,
    data: object
) {
    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-api-key": getApiKey()
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}
export async function read(
    url: string,
    authenticated: boolean = false
) {
    if (authenticated) {
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "x-api-key": getApiKey()
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return response.json();
    }
    else {
        const response = await fetch(url, {
            method: "GET"
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return response.json();
    }
}

export async function update(
    url: string,
    data: object
) {
    const response = await fetch(url, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "x-api-key": getApiKey()
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}

export async function del(
    url: string
) {
    const response = await fetch(url, {
        method: "DELETE",
        headers: {
            "x-api-key": getApiKey()
        }
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}