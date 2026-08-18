import http from 'node:http';
import dotenv from 'dotenv';
import { create, read, update, del } from './fetch-wrapper';
import db from './database';

dotenv.config();

const PORT = Number(process.env['PORT'] || 3000);
const COLLECTION_NAME = process.env['COLLECTION_NAME'];

if (!COLLECTION_NAME) {
    throw new Error(
        'COLLECTION_NAME is not defined in .env'
    );
}

const COLLECTION_URL =
    `https://api.restful-api.dev/collections/${COLLECTION_NAME}/objects`;

const getRequestBody = (
    req: http.IncomingMessage
): Promise<object> => {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', (chunk) => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                resolve(JSON.parse(body));
            } catch {
                reject(
                    new Error('Invalid JSON request body')
                );
            }
        });

        req.on('error', reject);
    });
};

const handleGetRequest = async (
    req: http.IncomingMessage,
    res: http.ServerResponse
) => {
    try {
        if (req.url === '/api/inventory') {
            const data = await read(
                COLLECTION_URL,
                true
            );

            res.writeHead(200, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify(data));
            return;
        }

        const parts = req.url?.split('/');
        const id = parts?.[3];

        if (id) {
            const data = await read(
                `${COLLECTION_URL}/${id}`,
                true
            );

            res.writeHead(200, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify(data));
            return;
        }

        res.writeHead(404, {
            'Content-Type': 'application/json'
        });

        res.end(
            JSON.stringify({
                message: 'Route not found'
            })
        );
    } catch (error) {
        console.error(error);

        res.writeHead(500, {
            'Content-Type': 'application/json'
        });

        res.end(
            JSON.stringify({
                message: 'Unable to load inventory'
            })
        );
    }
};

const handlePostRequest = async (
    req: http.IncomingMessage,
    res: http.ServerResponse
) => {
    if (req.url !== '/api/inventory') {
        res.writeHead(404, {
            'Content-Type': 'application/json'
        });

        res.end(
            JSON.stringify({
                message: 'Route not found'
            })
        );

        return;
    }

    try {
        const body = await getRequestBody(req);

        const data = await create(
            COLLECTION_URL,
            body
        );

        res.writeHead(201, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify(data));
    } catch (error) {
        console.error(error);

        res.writeHead(500, {
            'Content-Type': 'application/json'
        });

        res.end(
            JSON.stringify({
                message: 'Unable to create inventory object'
            })
        );
    }
};

const handlePutRequest = async (
    req: http.IncomingMessage,
    res: http.ServerResponse
) => {
    const parts = req.url?.split('/');
    const id = parts?.[3];

    if (!id) {
        res.writeHead(404, {
            'Content-Type': 'application/json'
        });

        res.end(
            JSON.stringify({
                message: 'Route not found'
            })
        );

        return;
    }

    try {
        const body = await getRequestBody(req);

        const data = await update(
            `${COLLECTION_URL}/${id}`,
            body
        );

        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify(data));
    } catch (error) {
        console.error(error);

        res.writeHead(500, {
            'Content-Type': 'application/json'
        });

        res.end(
            JSON.stringify({
                message: 'Unable to update inventory object'
            })
        );
    }
};

const handleDeleteRequest = async (
    req: http.IncomingMessage,
    res: http.ServerResponse
) => {
    const parts = req.url?.split('/');
    const id = parts?.[3];

    if (!id) {
        res.writeHead(404, {
            'Content-Type': 'application/json'
        });

        res.end(
            JSON.stringify({
                message: 'Route not found'
            })
        );

        return;
    }

    try {
        const data = await del(
            `${COLLECTION_URL}/${id}`
        );

        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify(data));
    } catch (error) {
        console.error(error);

        res.writeHead(500, {
            'Content-Type': 'application/json'
        });

        res.end(
            JSON.stringify({
                message: 'Unable to delete inventory object'
            })
        );
    }
};

const handleSavedGetRequest = (
    res: http.ServerResponse
) => {
    db.all(
        'SELECT * FROM saved_items',
        [],
        (error, rows) => {
            if (error) {
                console.error(error);

                res.writeHead(500, {
                    'Content-Type': 'application/json'
                });

                res.end(
                    JSON.stringify({
                        message: 'Unable to load saved items'
                    })
                );

                return;
            }

            res.writeHead(200, {
                'Content-Type': 'application/json'
            });

            res.end(
                JSON.stringify(rows)
            );
        }
    );
};

const handleSavedPostRequest = async (
    req: http.IncomingMessage,
    res: http.ServerResponse
) => {
    try {
        const body = await getRequestBody(req) as {
            objectId?: string;
            objectName?: string;
            source?: string;
        };

        if (!body.objectId || !body.objectName || !body.source) {
            res.writeHead(400, {
                'Content-Type': 'application/json'
            });

            res.end(
                JSON.stringify({
                    message: 'Missing saved item data'
                })
            );

            return;
        }

        db.run(
            `
                INSERT INTO saved_items (
                    object_id,
                    object_name,
                    source
                )
                VALUES (?, ?, ?)
            `,
            [
                body.objectId,
                body.objectName,
                body.source
            ],
            function (error) {
                if (error) {
                    console.error(error);

                    res.writeHead(500, {
                        'Content-Type': 'application/json'
                    });

                    res.end(
                        JSON.stringify({
                            message: 'Unable to save item'
                        })
                    );

                    return;
                }

                res.writeHead(201, {
                    'Content-Type': 'application/json'
                });

                res.end(
                    JSON.stringify({
                        id: this.lastID,
                        object_id: body.objectId,
                        object_name: body.objectName,
                        source: body.source
                    })
                );
            }
        );
    } catch (error) {
        console.error(error);

        res.writeHead(400, {
            'Content-Type': 'application/json'
        });

        res.end(
            JSON.stringify({
                message: 'Invalid request'
            })
        );
    }
};

const handleSavedDeleteRequest = (
    req: http.IncomingMessage,
    res: http.ServerResponse
) => {
    const parts = req.url?.split('/');
    const id = parts?.[3];

    if (!id) {
        res.writeHead(400, {
            'Content-Type': 'application/json'
        });

        res.end(
            JSON.stringify({
                message: 'Saved item ID is required'
            })
        );

        return;
    }

    db.run(
        'DELETE FROM saved_items WHERE id = ?',
        [id],
        function (error) {
            if (error) {
                console.error(error);

                res.writeHead(500, {
                    'Content-Type': 'application/json'
                });

                res.end(
                    JSON.stringify({
                        message: 'Unable to remove saved item'
                    })
                );

                return;
            }

            res.writeHead(200, {
                'Content-Type': 'application/json'
            });

            res.end(
                JSON.stringify({
                    message: 'Saved item removed'
                })
            );
        }
    );
};

const server = http.createServer(
    async (req, res) => {
        res.setHeader(
            'Access-Control-Allow-Origin',
            'http://localhost:4200'
        );

        res.setHeader(
            'Access-Control-Allow-Methods',
            'GET, POST, PUT, DELETE, OPTIONS'
        );

        res.setHeader(
            'Access-Control-Allow-Headers',
            'Content-Type, Authorization'
        );

        if (req.method === 'OPTIONS') {
            res.writeHead(204);
            res.end();
            return;
        }

        const { method } = req;

        switch (method) {
            case 'GET':
                if (req.url === '/api/saved') {
                    return handleSavedGetRequest(res);
                }
                return handleGetRequest(req, res);

            case 'POST':
                if (req.url === '/api/saved') {
                    return handleSavedPostRequest(req, res);
                }
                return handlePostRequest(req, res);

            case 'PUT':
                return handlePutRequest(req, res);

            case 'DELETE':
                if (req.url?.startsWith('/api/saved/')) {
                    return handleSavedDeleteRequest(req, res);
                }
                return handleDeleteRequest(req, res);

            default:
                res.writeHead(405, {
                    'Content-Type': 'application/json'
                });

                res.end(
                    JSON.stringify({
                        message: `Unsupported request method: ${method}`
                    })
                );
        }
    }
);

server.listen(PORT, () => {
    console.log(
        `Server is listening on http://localhost:${PORT}`
    );
});