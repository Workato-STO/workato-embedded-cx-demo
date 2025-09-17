import https from "https";
import {H3Event} from "h3";

export default defineEventHandler(async (event) => {
    return new Promise ((resolve, reject) => {
        const options = {
            headers: {
                'Authorization': `Bearer ${process.env.WK_API_TOKEN}`,
                'Content-Length': Buffer.byteLength(JSON.stringify({}))
            },
            method: 'PUT'
        };
        const id = getRouterParam(event, 'id')
        console.log(id, `${process.env.WK_HOST}/api/recipes/${id}/start`);
        https.request(`${process.env.WK_HOST}/api/recipes/${id}/start`, options, (res) => {
            if (res.statusCode !== 200) {
                console.log('ERROR');
                const error = `Request Failed. Status code: ${res.statusCode}: ${res.statusMessage}`;
                res.resume();
                sendError(error, event);
                reject(error);
            }

            res.setEncoding('utf8');
            let rawData = '';
            res.on('data', (chunk) => { rawData += chunk; });
            res.on('end', () => {
                try {
                    const parsedData = JSON.parse(rawData);
                    console.log(parsedData);

                    resolve(parsedData);
                } catch (e) {
                    sendError((e as Error).message, event);
                    reject(e)
                }
            });
        }).on("error", (err) => {
            sendError("Error: " + err.message, event);
            reject(err);
        });
    });

})

function sendError(message: string, event: H3Event) {
    console.error(message);

    setResponseStatus(event, 500, message)
}
